import subprocess
from pathlib import Path
import pysrt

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

def generate_srt(sentences, audio_duration, out_path):
    subs = pysrt.SubRipFile()
    per_sentence = audio_duration / len(sentences)

    current = 0.0
    for idx, sentence in enumerate(sentences):
        start = current
        end = current + per_sentence

        subs.append(
            pysrt.SubRipItem(
                index=idx + 1,
                start=pysrt.SubRipTime(seconds=start),
                end=pysrt.SubRipTime(seconds=end),
                text=sentence
            )
        )
        current = end

    subs.save(out_path)
