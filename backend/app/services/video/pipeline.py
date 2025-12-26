from pathlib import Path
import subprocess
import re
from .tts import generate_audio
from .subtitles import generate_srt
from .compositor import compose_video

def get_audio_duration(audio_path: Path) -> float:
    """Get the duration of an audio file in seconds using ffmpeg."""
    cmd = [
        "ffmpeg",
        "-i", str(audio_path),
        "-f", "null",
        "-"
    ]
    result = subprocess.run(cmd, capture_output=True, text=True)
    # Parse duration from ffmpeg output (format: Duration: HH:MM:SS.ms)
    match = re.search(r'Duration: (\d{2}):(\d{2}):(\d{2}\.\d{2})', result.stderr)
    if match:
        hours, minutes, seconds = match.groups()
        total_seconds = int(hours) * 3600 + int(minutes) * 60 + float(seconds)
        return total_seconds
    # Fallback to a default duration if parsing fails
    return 15.0

def generate_newsflash_video(
    flash_id: str,
    headline: str,
    script: str,
    output_path: Path
):
    workdir = Path(f"/tmp/{flash_id}")
    workdir.mkdir(parents=True, exist_ok=True)

    audio_path = workdir / "audio.mp3"
    subs_path = workdir / "subs.srt"

    # Get absolute path to background image
    current_dir = Path(__file__).parent
    background_image = current_dir / "assets" / "news_bg.jpg"

    # 1. Generate voice audio
    generate_audio(script, audio_path)

    # 2. Get actual audio duration and generate subtitles
    audio_duration = get_audio_duration(audio_path)
    sentences = [s.strip() for s in script.split(".") if s.strip()]
    generate_srt(sentences, audio_duration=audio_duration, out_path=subs_path)

    # 3. Compose final video
    compose_video(
        background_image=str(background_image),
        audio_path=audio_path,
        headline=headline,
        subtitles_path=subs_path,
        output_path=output_path
    )

    return {
        "status": "completed",
        "video_path": str(output_path)
    }
