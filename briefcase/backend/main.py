import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers.brief import router as brief_router

app = FastAPI(title="Briefcase API", version="1.0.0")

# CORS — allow frontend origins
origins = [
    "http://localhost:3000",
    "https://localhost:3000",
]

# Add production frontend URL if set
frontend_url = os.environ.get("FRONTEND_URL")
if frontend_url:
    origins.append(frontend_url)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(brief_router)


@app.get("/health")
async def health():
    return {"status": "ok"}
