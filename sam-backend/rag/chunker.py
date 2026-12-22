from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path
from typing import List

from pypdf import PdfReader

DEFAULT_SEPARATORS = ["\n\n", "\n", ". ", " ", ""]

# Clean common PDF icon-font ligature tokens extracted from resumes
_PDF_ARTIFACT_PATTERN = re.compile(
    r"/(?:mobile-alt|globe-americas|linkedin-in|github|envelope|map-marker-alt|phone)\s*",
    re.IGNORECASE,
)


@dataclass(frozen=True)
class ResumeChunk:
    chunk_id: str
    page: int
    text: str
    source: str = "Resume"
    label: str = ""


def _clean_pdf_text(raw_text: str) -> str:
    cleaned = _PDF_ARTIFACT_PATTERN.sub("", raw_text)
    lines = []
    for line in cleaned.splitlines():
        stripped = line.rstrip()
        # Drop bare PDF page counters like "1/2" or "2/2"
        if re.fullmatch(r"\d+\s*/\s*\d+", stripped.strip()):
            continue
        lines.append(stripped)
    return "\n".join(lines).strip()


def _split_long_piece(text: str, chunk_size: int, chunk_overlap: int) -> List[str]:
    pieces: List[str] = []
    start = 0
    step = max(1, chunk_size - chunk_overlap)
    while start < len(text):
        piece = text[start : start + chunk_size].strip()
        if piece:
            pieces.append(piece)
        if start + chunk_size >= len(text):
            break
        start += step
    return pieces


def recursive_split_text(
    text: str,
    chunk_size: int = 500,
    chunk_overlap: int = 80,
    separators: List[str] | None = None,
) -> List[str]:
    """Recursively split text into overlapping chunks near chunk_size."""
    cleaned = text.strip()
    if not cleaned:
        return []
    if len(cleaned) <= chunk_size:
        return [cleaned]

    active_seps = separators if separators is not None else DEFAULT_SEPARATORS
    chosen_sep = ""
    remaining_seps: List[str] = []

    for idx, sep in enumerate(active_seps):
        if sep == "" or sep in cleaned:
            chosen_sep = sep
            remaining_seps = active_seps[idx + 1 :]
            break

    if chosen_sep == "":
        return _split_long_piece(cleaned, chunk_size, chunk_overlap)

    raw_parts = [p.strip() for p in cleaned.split(chosen_sep) if p.strip()]
    chunks: List[str] = []
    current = ""

    for part in raw_parts:
        candidate = f"{current}{chosen_sep}{part}".strip() if current else part
        if len(candidate) <= chunk_size:
            current = candidate
            continue

        if current:
            chunks.append(current)
            tail = current[-chunk_overlap:].strip() if chunk_overlap > 0 else ""
            current = f"{tail}{chosen_sep}{part}".strip() if tail else part
        else:
            current = part

        if len(current) > chunk_size:
            sub_chunks = recursive_split_text(
                current, chunk_size, chunk_overlap, remaining_seps
            )
            if len(sub_chunks) > 1:
                chunks.extend(sub_chunks[:-1])
                current = sub_chunks[-1]
            elif sub_chunks:
                current = sub_chunks[0]

    if current:
        chunks.append(current)

    return chunks


def load_and_chunk_pdf(
    pdf_path: Path,
    chunk_size: int = 500,
    chunk_overlap: int = 80,
) -> List[ResumeChunk]:
    """Read a PDF file page-by-page and split into overlapping ResumeChunks."""
    if not pdf_path.exists():
        raise FileNotFoundError(f"Resume PDF not found at: {pdf_path}")

    reader = PdfReader(str(pdf_path))
    all_chunks: List[ResumeChunk] = []
    chunk_counter = 0

    for page_index, page in enumerate(reader.pages, start=1):
        raw_text = page.extract_text() or ""
        normalized = _clean_pdf_text(raw_text)
        if not normalized:
            continue

        page_chunks = recursive_split_text(
            normalized,
            chunk_size=chunk_size,
            chunk_overlap=chunk_overlap,
        )
        for text in page_chunks:
            chunk_counter += 1
            all_chunks.append(
                ResumeChunk(
                    chunk_id=f"resume_p{page_index}_c{chunk_counter}",
                    page=page_index,
                    text=text,
                    source="Resume",
                    label=f"Resume · Page {page_index}",
                )
            )

    return all_chunks


def load_and_chunk_markdown(
    md_path: Path,
    chunk_size: int = 500,
    chunk_overlap: int = 80,
) -> List[ResumeChunk]:
    """Split a Markdown/text knowledge file by section headings into overlapping chunks."""
    if not md_path.exists():
        return []

    raw = md_path.read_text(encoding="utf-8", errors="ignore").strip()
    if not raw:
        return []

    stem_slug = re.sub(r"[^a-z0-9]+", "_", md_path.stem.lower()).strip("_") or "doc"
    source_name = "Portfolio" if "portfolio" in stem_slug else md_path.stem.replace("_", " ").title()

    sections: List[tuple[str, str]] = []
    current_heading = source_name
    buffer: List[str] = []

    for line in raw.splitlines():
        if line.startswith("## "):
            body = "\n".join(buffer).strip()
            if body:
                sections.append((current_heading, body))
            current_heading = line[3:].strip() or source_name
            buffer = [line[3:].strip()]
        elif line.startswith("# "):
            # Keep document title only as context if followed by intro prose
            continue
        else:
            buffer.append(line)

    tail_body = "\n".join(buffer).strip()
    if tail_body:
        sections.append((current_heading, tail_body))

    chunks: List[ResumeChunk] = []
    counter = 0
    for heading, body in sections:
        parts = recursive_split_text(
            body,
            chunk_size=chunk_size,
            chunk_overlap=chunk_overlap,
        )
        for text in parts:
            counter += 1
            chunks.append(
                ResumeChunk(
                    chunk_id=f"{stem_slug}_c{counter}",
                    page=0,
                    text=text,
                    source=source_name,
                    label=f"{source_name} · {heading}",
                )
            )

    return chunks


def load_and_chunk_knowledge_base(
    data_dir: Path,
    chunk_size: int = 500,
    chunk_overlap: int = 80,
) -> List[ResumeChunk]:
    """Load and chunk resume.pdf plus all .md/.txt files in data_dir."""
    all_chunks: List[ResumeChunk] = []

    if not data_dir.exists():
        return all_chunks

    pdf_files = sorted(data_dir.glob("*.pdf"))
    for pdf_path in pdf_files:
        all_chunks.extend(
            load_and_chunk_pdf(
                pdf_path,
                chunk_size=chunk_size,
                chunk_overlap=chunk_overlap,
            )
        )

    text_files = sorted(
        list(data_dir.glob("*.md")) + list(data_dir.glob("*.txt"))
    )
    for text_path in text_files:
        all_chunks.extend(
            load_and_chunk_markdown(
                text_path,
                chunk_size=chunk_size,
                chunk_overlap=chunk_overlap,
            )
        )

    return all_chunks
