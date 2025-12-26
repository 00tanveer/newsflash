import subprocess
import tempfile
from pathlib import Path
import textwrap

def compose_video(
    background_image: str,
    audio_path,
    subtitles_path,
    headline: str,
    output_path
):
    # Wrap the headline text to fit within the video width
    # Assuming ~30 characters per line for a reasonable fit at fontsize 40
    wrapped_headline = '\n'.join(textwrap.wrap(headline, width=30))
    
    # Escape special characters for ffmpeg drawtext
    # Replace newlines with the proper escape sequence that drawtext understands
    escaped_headline = wrapped_headline.replace('\\', '\\\\').replace("'", "\\'").replace(':', '\\:')
    
    try:
        # Build video filter with headline at top and subtitles at bottom
        # Use text parameter instead of textfile, with proper line spacing
        video_filter = (
            f"drawtext=text='{escaped_headline}':"
            f"fontfile='/System/Library/Fonts/Supplemental/Arial Bold.ttf':"
            f"fontcolor=white:"
            f"fontsize=40:"
            f"line_spacing=10:"
            f"x=(w-text_w)/2:"
            f"y=80:"
            f"box=1:"
            f"boxcolor=black@0.7:"
            f"boxborderw=20,"
            f"subtitles={subtitles_path}"
        )

        cmd = [
            "ffmpeg",
            "-y",
            "-loop", "1",
            "-i", background_image,
            "-i", str(audio_path),
            "-vf", video_filter,
            "-c:v", "libx264",
            "-c:a", "aac",
            "-shortest",
            str(output_path)
        ]

        subprocess.run(cmd, check=True, capture_output=True, text=True)
    finally:
        pass
