"""Generate lightweight WebP media derivatives for the portfolio.

The source GIFs remain untouched. Posters are generated for every GIF, while
animated previews are generated for the first GIF-backed section of each work
in docs/assets/js/database.js.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
GIF_DIR = ROOT / "docs" / "assets" / "gif"
OUT_DIR = ROOT / "docs" / "assets" / "previews"
MANIFEST_PATH = ROOT / "docs" / "assets" / "media-index.json"
DATABASE_PATH = ROOT / "docs" / "assets" / "js" / "database.js"


def first_gif_sections() -> set[str]:
    """Return the first GIF image in each database work's sections array."""
    source = DATABASE_PATH.read_text(encoding="utf-8")
    result: set[str] = set()
    for match in re.finditer(r"sections\s*:\s*\[", source):
        end = source.find("\n            ]", match.end())
        section_source = source[match.end() : end if end >= 0 else len(source)]
        image = re.search(r'image\s*:\s*["\']([^"\']+\.gif)["\']', section_source, re.I)
        if image:
            result.add(image.group(1))
    return result


def rgba_frame(image: Image.Image, size: tuple[int, int]) -> Image.Image:
    frame = image.convert("RGBA")
    return ImageOps.contain(frame, size, method=Image.Resampling.LANCZOS)


def frame_at(image: Image.Image, target_ms: float, frame_count: int) -> Image.Image:
    image.seek(0)
    elapsed = 0.0
    for index in range(frame_count):
        duration = max(float(image.info.get("duration", 100)), 1.0)
        if elapsed + duration > target_ms or index == frame_count - 1:
            return image.copy()
        elapsed += duration
        image.seek(index + 1)
    return image.copy()


def make_poster(source: Path, destination: Path) -> dict:
    with Image.open(source) as image:
        image.seek(0)
        original = image.convert("RGBA")
        scale = min(960 / original.width, 720 / original.height, 1.0)
        size = (max(1, round(original.width * scale)), max(1, round(original.height * scale)))
        poster = rgba_frame(original, size)
        poster.save(destination, "WEBP", quality=76, method=6)
        return {"width": poster.width, "height": poster.height}


def make_preview(source: Path, destination: Path) -> dict:
    with Image.open(source) as image:
        frame_count = getattr(image, "n_frames", 1)
        durations: list[float] = []
        total_ms = 0.0
        for index in range(frame_count):
            image.seek(index)
            duration = max(float(image.info.get("duration", 100)), 1.0)
            durations.append(duration)
            total_ms += duration
        preview_ms = min(total_ms, 6000.0)
        frame_total = max(1, min(60, round(preview_ms / 1000 * 10)))
        scale = min(720 / image.width, 1.0)
        size = (max(1, round(image.width * scale)), max(1, round(image.height * scale)))
        frames = []
        for index in range(frame_total):
            target_ms = min(preview_ms - 0.01, index * 100.0)
            frames.append(rgba_frame(frame_at(image, target_ms, frame_count), size))
        frames[0].save(
            destination,
            "WEBP",
            save_all=True,
            append_images=frames[1:],
            duration=100,
            loop=0,
            quality=60,
            method=4,
        )
        return {"width": frames[0].width, "height": frames[0].height, "durationMs": round(preview_ms)}


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    preview_sources = first_gif_sections()
    manifest: dict[str, dict] = {}
    for source in sorted(GIF_DIR.glob("*.gif"), key=lambda path: path.name.lower()):
        stem = source.stem
        poster_path = OUT_DIR / f"{stem}-poster.webp"
        poster_meta = make_poster(source, poster_path)
        with Image.open(source) as original:
            duration_ms = 0.0
            for index in range(getattr(original, "n_frames", 1)):
                original.seek(index)
                duration_ms += max(float(original.info.get("duration", 100)), 1.0)
        entry = {
            "poster": f"assets/previews/{poster_path.name}",
            "width": poster_meta["width"],
            "height": poster_meta["height"],
            "durationMs": round(duration_ms),
        }
        if source.name in preview_sources:
            preview_path = OUT_DIR / f"{stem}-preview.webp"
            entry.update({"preview": f"assets/previews/{preview_path.name}", **make_preview(source, preview_path)})
        manifest[f"assets/gif/{source.name}"] = entry
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Generated {len(manifest)} posters and {sum('preview' in item for item in manifest.values())} animated previews.")


if __name__ == "__main__":
    main()
