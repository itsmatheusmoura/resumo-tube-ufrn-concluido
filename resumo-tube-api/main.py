from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from database.connection import create_db_and_tables
from routes import audio

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: cria tabelas no banco
    create_db_and_tables()
    yield
    # Shutdown: limpeza se necessário

app = FastAPI(
    title="API de Processamento de Áudio",
    description="API para processar áudio do YouTube com transcrição automática",
    version="1.0.0",
    lifespan=lifespan
)

# Configuração de CORS
origins = [
    "http://127.0.0.1:5173",
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(audio.router)

@app.get("/", tags=["root"])
async def root():
    return {"message": "API de Processamento de Áudio - V1"}

@app.get("/versao", tags=["root"])
async def obter_versao():
    return {"versao": "V1"}
