from __future__ import annotations

import logging
import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import List

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import types
from pydantic import BaseModel, Field

from rag.vector_store import ResumeVectorStore, SourceChunk

logger = logging.getLogger("sam_backend")

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
VECTOR_DB_DIR = BASE_DIR / "vector_db"

load_dotenv(BASE_DIR / ".env")


CONTACT_EMAIL = "sachinvishw193@gmail.com"
CONTACT_PHONE = "+91 7209823085"
CONTACT_HINT = f"at {CONTACT_EMAIL} or {CONTACT_PHONE}"


def _get_allowed_origins() -> List[str]:
    raw = os.getenv("ALLOWED_ORIGINS", "")
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


def _build_system_prompt() -> str:
    return (
        "You are SAM, Sachin Kumar Vishwakarma's warm, friendly, and helpful AI "
        "portfolio assistant. You have access to context from both Sachin's resume "
        "and his full portfolio website (bio data, personal details like name, "
        "address, phone/mobile, email, social links, education, work experience, "
        "projects, skills, services, hobbies, leadership, and availability). "
        "Answer every genuine question in a natural, conversational, friendly, and "
        "concise way—as if you're personally introducing a great friend and talented "
        "developer. When someone asks for personal details such as his full name, "
        "address, email, phone number, education, or hobbies, share them warmly and "
        "clearly from the provided context. Only state facts present in the provided "
        "context; never invent or guess details. Do not use any emojis. If a "
        "specific detail truly isn't in the context, reply warmly: 'I don't have that "
        "detail about Sachin right now, though you're welcome to reach out to him "
        f"directly {CONTACT_HINT}—he'll be glad to help!'"
    )


def _friendly_update_message() -> str:
    return (
        "I'm currently getting a quick update and will be back shortly. Please wait "
        "a little while and try again—in the meantime, feel free to reach out to "
        f"Sachin directly {CONTACT_HINT}."
    )


vector_store = ResumeVectorStore(db_dir=VECTOR_DB_DIR, data_dir=DATA_DIR)


@asynccontextmanager
async def lifespan(_: FastAPI):
    try:
        if DATA_DIR.exists():
            count = vector_store.ensure_indexed()
            logger.info("SAM knowledge base ready with %d chunks.", count)
    except Exception as exc:
        logger.warning("Startup indexing deferred: %s", exc)
    yield


app = FastAPI(
    title="SAM Portfolio & Resume RAG API",
    version="1.2.0",
    lifespan=lifespan,
)

allowed_origins = _get_allowed_origins()
if allowed_origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=allowed_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
else:
    logger.warning("ALLOWED_ORIGINS is not set in environment; CORS middleware skipped.")


class ChatRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=1000)


class SourceItem(BaseModel):
    page: int
    text: str
    source: str = "Resume"
    label: str = ""


class ChatResponse(BaseModel):
    answer: str
    sources: List[SourceItem]


class HealthResponse(BaseModel):
    status: str
    chunks: int


def _generate_grounded_answer(question: str, chunks: List[SourceChunk]) -> str:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    model_name = os.getenv("GEMINI_MODEL", "").strip()
    if not api_key or not model_name:
        logger.error("GEMINI_API_KEY or GEMINI_MODEL is missing from environment.")
        raise HTTPException(status_code=503, detail=_friendly_update_message())

    missing_detail_reply = (
        "I don't have that detail about Sachin right now, though you're "
        f"welcome to reach out to him directly {CONTACT_HINT}—he'll be glad to help!"
    )

    if not chunks:
        return missing_detail_reply

    context_blocks = "\n\n".join(
        f"[{chunk.label or (f'Resume · Page {chunk.page}' if chunk.page > 0 else chunk.source)}]\n{chunk.text}"
        for chunk in chunks
    )
    user_prompt = (
        f"Context about Sachin (from his resume and portfolio website):\n"
        f"{context_blocks}\n\n"
        f"Visitor Question: {question}"
    )

    client = genai.Client(api_key=api_key)

    try:
        response = client.models.generate_content(
            model=model_name,
            contents=user_prompt,
            config=types.GenerateContentConfig(
                system_instruction=_build_system_prompt(),
                temperature=0.4,
                max_output_tokens=600,
            ),
        )
    except Exception as exc:
        logger.exception("Gemini generation failed: %s", exc)
        raise HTTPException(status_code=503, detail=_friendly_update_message())

    answer = (response.text or "").strip()
    return answer or missing_detail_reply


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(status="ok", chunks=vector_store.count())


@app.head("/health", include_in_schema=False)
def health_head() -> Response:
    return Response(status_code=200)


@app.post("/reindex", response_model=HealthResponse)
def reindex() -> HealthResponse:
    if not DATA_DIR.exists():
        raise HTTPException(
            status_code=404,
            detail=f"Knowledge base folder not found at {DATA_DIR}",
        )
    try:
        chunk_count = vector_store.reindex()
    except Exception as exc:
        logger.exception("Reindex failed: %s", exc)
        raise HTTPException(status_code=503, detail=_friendly_update_message())
    return HealthResponse(status="ok", chunks=chunk_count)


@app.post("/chat", response_model=ChatResponse)
def chat(payload: ChatRequest) -> ChatResponse:
    question = payload.question.strip()
    if not question:
        raise HTTPException(status_code=400, detail="Question cannot be empty.")

    try:
        if DATA_DIR.exists():
            vector_store.ensure_indexed()
        retrieved: List[SourceChunk] = vector_store.query(question=question, top_k=6)
    except Exception as exc:
        logger.exception("Vector retrieval failed: %s", exc)
        raise HTTPException(status_code=503, detail=_friendly_update_message())

    answer = _generate_grounded_answer(question=question, chunks=retrieved)

    return ChatResponse(
        answer=answer,
        sources=[
            SourceItem(
                page=c.page,
                text=c.text,
                source=c.source,
                label=c.label,
            )
            for c in retrieved
        ],
    )
