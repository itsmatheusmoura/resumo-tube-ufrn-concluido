
from sqlmodel import SQLModel, Field

class UrlModel(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    url: str = Field(index=True)
    email: str = Field(index=True)
