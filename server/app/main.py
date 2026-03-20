from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.generate import router as generate_router
from app.api.routes.health import router as health_router

app = FastAPI(title="CareerCopilot AI API")

origins = [
    "http://localhost:5173",
    "http://localhost:5181",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(generate_router)


@app.get("/")
def read_root():
    return {"message": "CareerCopilot AI API is running"}