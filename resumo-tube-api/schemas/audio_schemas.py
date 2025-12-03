from pydantic import BaseModel, EmailStr

class ProcessarAudioRequest(BaseModel):
    url: str
    email: EmailStr

    class Config:
        json_schema_extra = {
            "example": {
                "url": "https://www.youtube.com/watch?v=exemplo",
                "email": "usuario@exemplo.com"
            }
        }

class ProcessarAudioResponse(BaseModel):
    message: str
    url: str
    email: str
