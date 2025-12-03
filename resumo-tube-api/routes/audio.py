from typing import Annotated
from fastapi import APIRouter, BackgroundTasks, Query
from sqlmodel import select

from schemas.audio_schemas import ProcessarAudioRequest, ProcessarAudioResponse
from services.audio_service import processar_audio_e_enviar
from database.connection import SessionDep
from models.url_model import UrlModel

router = APIRouter(prefix="/audio", tags=["audio"])

@router.post("/processar", response_model=ProcessarAudioResponse)
async def processar_audio(
    request: ProcessarAudioRequest,
    background_tasks: BackgroundTasks,
    session: SessionDep
):
    url_model = UrlModel(url=request.url, email=request.email)
    session.add(url_model)
    session.commit()
    session.refresh(url_model)

    # Adiciona task em background
    background_tasks.add_task(
        processar_audio_e_enviar,
        request.url,
        request.email
    )

    return ProcessarAudioResponse(
        message="Processamento iniciado. Voce receberao resultado por email em breve.",
        url=request.url,
        email=request.email,
    )

@router.get("/", response_model=list[UrlModel])
async def listar_urls(
    session: SessionDep,
    offset: int = 0,
    limit: Annotated[int, Query(le=100)] = 100,
):
    urls = session.exec(select(UrlModel).offset(offset).limit(limit)).all()
    return urls
