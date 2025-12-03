import re
import unicodedata
import requests
import yt_dlp
import os
from requests.auth import HTTPBasicAuth

from dotenv import load_dotenv
import whisper

DOWNLOAD_DIR = "downloads"

load_dotenv()
# 🚫 Desativa completamente o CUDA
os.environ["CUDA_VISIBLE_DEVICES"] = ""


os.makedirs(DOWNLOAD_DIR, exist_ok=True)
N8N_WEBHOOK_URL=os.getenv("N8N_WEBHOOK_URL", "")
N8N_WEBHOOK_USER=os.getenv("N8N_WEBHOOK_USER", "")
N8N_WEBHOOK_PASSWORD=os.getenv("N8N_WEBHOOK_PASSWORD", "")
API_KEY=os.getenv("API_KEY", "")

basic = HTTPBasicAuth(N8N_WEBHOOK_USER, N8N_WEBHOOK_PASSWORD)
model = whisper.load_model("small")
def sanitize_filename(name: str) -> str:
    name = unicodedata.normalize("NFKD", name)
    name = name.encode("ASCII", "ignore").decode("utf-8")
    safe = re.sub(r"[^\w\-]+", "_", name).lower()
    return safe[:100]

def baixar_audio(url: str):
    with yt_dlp.YoutubeDL({"quiet": True}) as ydl:
        info = ydl.extract_info(url, download=False)
        title = sanitize_filename(info.get("title", "audio"))

    output_path = os.path.join(DOWNLOAD_DIR, f"{title}.%(ext)s")

    ydl_opts = {
        "format": "bestaudio/best",
        "outtmpl": output_path,
        "quiet": True,
        "postprocessors": [
            {
                "key": "FFmpegExtractAudio",
                "preferredcodec": "mp3",
                "preferredquality": "192",
            }
        ],
    }

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=True)

    filename = f"{title}.mp3"
    filepath = os.path.join(DOWNLOAD_DIR, filename)

    return {
        "title": info.get("title"),
        "uploader": info.get("uploader"),
        "duration": info.get("duration"),
        "filename": filename,
        "filepath": filepath,
    }

def processar_audio_e_enviar(url: str, email: str):
    try:
        print(f"Iniciando download de {url}")
        result = baixar_audio(url)
        filepath = result["filepath"]

        print(f"Transcrevendo: {result['filename']}")
        texto_transcrito = model.transcribe(filepath)["text"]

        payload = {
            "email": email,
            "title": result["title"],
            "uploader": result["uploader"],
            "duration": result["duration"],
            "filename": result["filename"],
            "text": texto_transcrito,
        }

        print(f"📤 Enviando resultado para n8n: {N8N_WEBHOOK_URL}")
        response = requests.post(N8N_WEBHOOK_URL, json=payload, auth=basic)
        print(f"✅ Enviado com status {response.status_code}")

    except Exception as e:
        print(f" Erro ao processar áudio: {e}")


