from __future__ import annotations

import hashlib
import json
import os
from dataclasses import dataclass
from pathlib import Path
from typing import List

import chromadb
from google import genai

from rag.chunker import ResumeChunk, load_and_chunk_knowledge_base

COLLECTION_NAME = "sachin_resume_chunks"
DEFAULT_EMBEDDING_MODEL = "gemini-embedding-001"
MANIFEST_FILENAME = "index_manifest.json"
EMBED_BATCH_SIZE = 50


@dataclass(frozen=True)
class SourceChunk:
    page: int
    text: str
    source: str = "Resume"
    label: str = ""


class ResumeVectorStore:
    """Persistent ChromaDB wrapper indexing resume PDF and portfolio docs via Gemini embeddings."""

    def __init__(self, db_dir: Path, data_dir: Path) -> None:
        self.db_dir = db_dir
        self.data_dir = data_dir
        self.manifest_path = self.db_dir / MANIFEST_FILENAME
        self.db_dir.mkdir(parents=True, exist_ok=True)
        self._client = chromadb.PersistentClient(path=str(self.db_dir))
        self._collection = self._client.get_or_create_collection(
            name=COLLECTION_NAME,
            embedding_function=None,
        )

    def count(self) -> int:
        return self._collection.count()

    def _compute_data_fingerprint(self) -> str:
        """Compute a SHA-256 fingerprint across all PDF, MD, and TXT files in data_dir."""
        hasher = hashlib.sha256()
        if not self.data_dir.exists():
            return hasher.hexdigest()

        files = sorted(
            list(self.data_dir.glob("*.pdf"))
            + list(self.data_dir.glob("*.md"))
            + list(self.data_dir.glob("*.txt"))
        )
        for file_path in files:
            hasher.update(file_path.name.encode("utf-8"))
            hasher.update(file_path.read_bytes())
        return hasher.hexdigest()

    def _read_manifest_fingerprint(self) -> str | None:
        if not self.manifest_path.exists():
            return None
        try:
            data = json.loads(self.manifest_path.read_text(encoding="utf-8"))
            value = data.get("fingerprint")
            return str(value) if isinstance(value, str) else None
        except Exception:
            return None

    def _write_manifest_fingerprint(self, fingerprint: str, chunk_count: int) -> None:
        self.manifest_path.write_text(
            json.dumps(
                {"fingerprint": fingerprint, "chunks": chunk_count},
                indent=2,
            ),
            encoding="utf-8",
        )

    def _embed_texts(self, texts: List[str]) -> List[List[float]]:
        api_key = os.getenv("GEMINI_API_KEY", "").strip()
        if not api_key or api_key == "your_key_here":
            raise RuntimeError(
                "GEMINI_API_KEY is not configured in sam-backend/.env."
            )

        embed_model = (
            os.getenv("GEMINI_EMBEDDING_MODEL", DEFAULT_EMBEDDING_MODEL).strip()
            or DEFAULT_EMBEDDING_MODEL
        )
        client = genai.Client(api_key=api_key)

        all_embeddings: List[List[float]] = []
        for start in range(0, len(texts), EMBED_BATCH_SIZE):
            batch = texts[start : start + EMBED_BATCH_SIZE]
            response = client.models.embed_content(
                model=embed_model,
                contents=batch,
            )
            all_embeddings.extend(
                [list(item.values) for item in (response.embeddings or [])]
            )
        return all_embeddings

    def ensure_indexed(self) -> int:
        """Index data_dir if collection is empty or source documents have changed."""
        existing = self.count()
        current_fp = self._compute_data_fingerprint()
        saved_fp = self._read_manifest_fingerprint()

        if existing > 0 and saved_fp == current_fp:
            return existing

        api_key = os.getenv("GEMINI_API_KEY", "").strip()
        if not api_key or api_key == "your_key_here":
            return existing

        return self.reindex()

    def reindex(self) -> int:
        """Reload and re-chunk all resume/portfolio documents and persist to ChromaDB."""
        chunks: List[ResumeChunk] = load_and_chunk_knowledge_base(
            self.data_dir,
            chunk_size=500,
            chunk_overlap=80,
        )

        # Reset collection cleanly so stale chunks are removed
        try:
            self._client.delete_collection(name=COLLECTION_NAME)
        except Exception:
            pass

        self._collection = self._client.get_or_create_collection(
            name=COLLECTION_NAME,
            embedding_function=None,
        )

        if not chunks:
            self._write_manifest_fingerprint(self._compute_data_fingerprint(), 0)
            return 0

        texts = [c.text for c in chunks]
        embeddings = self._embed_texts(texts)

        self._collection.add(
            ids=[c.chunk_id for c in chunks],
            documents=texts,
            embeddings=embeddings,
            metadatas=[
                {
                    "page": c.page,
                    "source": c.source,
                    "label": c.label,
                }
                for c in chunks
            ],
        )

        self._write_manifest_fingerprint(self._compute_data_fingerprint(), len(chunks))
        return len(chunks)

    def query(self, question: str, top_k: int = 6) -> List[SourceChunk]:
        """Retrieve top-k semantically similar chunks across resume and portfolio data."""
        total = self.count()
        if total == 0:
            return []

        query_embeddings = self._embed_texts([question])
        n_results = min(top_k, total)
        results = self._collection.query(
            query_embeddings=query_embeddings,
            n_results=n_results,
            include=["documents", "metadatas"],
        )

        docs = (results.get("documents") or [[]])[0]
        metas = (results.get("metadatas") or [[]])[0]

        sources: List[SourceChunk] = []
        for doc, meta in zip(docs, metas):
            if isinstance(meta, dict):
                page_val = int(meta.get("page", 0))
                source_val = str(meta.get("source", "Resume"))
                label_val = str(meta.get("label", ""))
            else:
                page_val = 0
                source_val = "Resume"
                label_val = ""
            sources.append(
                SourceChunk(
                    page=page_val,
                    text=doc,
                    source=source_val,
                    label=label_val,
                )
            )

        return sources
