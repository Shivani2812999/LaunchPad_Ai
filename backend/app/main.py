from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.stripe import router as stripe_router

from app.routes.analyze import router

app = FastAPI(title="LaunchPad AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)



app.include_router(
    stripe_router,
    prefix="/api/stripe",
    tags=["Stripe"]
)
@app.get("/")
def home():
    return {
        "message": "LaunchPad AI Backend Running"
    }