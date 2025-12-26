import subprocess
from pathlib import Path

def generate_audio(text: str, out_path: Path):
    """
    Uses Edge TTS (system tool) to generate voice audio.
    """
    cmd = [
        "edge-tts",
        "--voice", "en-US-AriaNeural",
        "--text", text,
        "--write-media", str(out_path)
    ]
    subprocess.run(cmd, check=True)
