from fastapi import APIRouter
from app.services.video.pipeline import generate_newsflash_video
from pathlib import Path

router = APIRouter()

@router.post("/generate-video")
def generate_video():
    # Use absolute path for output
    output_dir = Path(__file__).parent.parent.parent.parent / "data" / "outputs"
    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / "newsflash.mp4"

    result = generate_newsflash_video(
        flash_id="demo_flash",
        headline="Earthquake hits eastern Turkey and ravages entire region",
        script=(
            "A magnitude six point two earthquake has been reported "
            "in eastern Turkey. Officials say emergency teams are being deployed. "
            "No casualties have been confirmed at this time."
        ),
        output_path=output_path
    )

    return result
