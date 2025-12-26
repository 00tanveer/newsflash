from fastapi import FastAPI
from app.api.v1.video import router as video_router
import uvicorn

app = FastAPI(title="Newsflash Video Generator")

app.include_router(video_router, prefix="/api")

@app.get("/")
def health():
    return {"status": "ok"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
