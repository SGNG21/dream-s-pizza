"""Traitement des visuels bruts -> assets optimisés du site.

- Détourage des sujets photographiés sur fond noir studio (seuil de luminance + nettoyage morphologique + adoucissement).
- Export WebP avec transparence, recadrage carré centré.
- Texture de la pizza 3D : recadrage sur le cercle de la pizza (centre et rayon mesurés sur le masque).

Usage : python3 tools/process_assets.py <dossier_raw> <dossier_public_assets>
Les sujets sombres (olives, chocolat) sur fond noir doivent passer par un vrai détourage IA (voir docs/licences.md).
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

RAW, OUT = Path(sys.argv[1]), Path(sys.argv[2])


def mask_of(img: Image.Image, thr: int = 26) -> np.ndarray:
    a = np.asarray(img.convert("RGB")).astype(np.float32)
    lum = a.max(axis=2)  # la valeur max résiste mieux aux zones très saturées
    m = lum > thr
    m = ndimage.binary_opening(m, iterations=2)
    m = ndimage.binary_closing(m, iterations=6)
    m = ndimage.binary_fill_holes(m)
    lab, n = ndimage.label(m)
    if n > 1:
        sizes = ndimage.sum(m, lab, range(1, n + 1))
        keep = 1 + int(np.argmax(sizes))
        # garde aussi les éléments secondaires significatifs (feuilles qui dépassent…)
        big = [i + 1 for i, s in enumerate(sizes) if s > 0.02 * sizes.max()]
        m = np.isin(lab, big) if big else lab == keep
    return m


def cutout(src: Path, dst: Path, size: int = 900, pad: float = 0.04) -> dict:
    img = Image.open(src).convert("RGB")
    m = mask_of(img)
    alpha = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6))
    rgba = img.copy()
    rgba.putalpha(alpha)
    ys, xs = np.nonzero(m)
    cx, cy = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2
    half = max(xs.max() - xs.min(), ys.max() - ys.min()) / 2 * (1 + pad)
    box = tuple(int(round(v)) for v in (cx - half, cy - half, cx + half, cy + half))
    sq = rgba.crop(box).resize((size, size), Image.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    sq.save(dst, "WEBP", quality=84, method=6)
    return {"file": str(dst.name), "w": size, "h": size}


def pizza_texture(src: Path, dst: Path, size: int = 1024) -> dict:
    """Recadre exactement sur le disque de la pizza pour l'appliquer sur la géométrie 3D."""
    img = Image.open(src).convert("RGB")
    m = mask_of(img)
    ys, xs = np.nonzero(m)
    cx, cy = xs.mean(), ys.mean()
    r = np.sqrt(m.sum() / np.pi)
    half = r * 1.04
    box = tuple(int(round(v)) for v in (cx - half, cy - half, cx + half, cy + half))
    alpha = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
    rgba = img.copy()
    rgba.putalpha(alpha)
    out = rgba.crop(box).resize((size, size), Image.LANCZOS)
    out.save(dst, "WEBP", quality=88, method=6)
    # carte de relief (niveaux de gris adoucis) pour accrocher la lumière studio
    bump = out.convert("L").filter(ImageFilter.GaussianBlur(1.5))
    bump.save(dst.with_name(dst.stem + "-bump.webp"), "WEBP", quality=80)
    return {"file": dst.name, "radiusRatio": round(float(r / (2 * half)), 4)}


def grain(dst: Path, size: int = 256):
    rng = np.random.default_rng(7)
    n = (rng.random((size, size)) * 255).astype(np.uint8)
    Image.fromarray(n, "L").save(dst)


if __name__ == "__main__":
    manifest = {}
    prod = OUT / "products"
    for f in sorted(RAW.glob("*.webp")):
        name = f.stem
        if name.startswith(("pizza-", "dessert-", "drink-", "ing-", "slice-")):
            sub = "ingredients" if name.startswith(("ing-", "slice-")) else "products"
            manifest[name] = cutout(f, OUT / sub / f"{name}.webp", 600 if sub == "ingredients" else 900)
            print("cutout", name)
    top = RAW / "pizza-top.webp"
    if top.exists():
        manifest["pizza-texture"] = pizza_texture(top, OUT / "textures" / "pizza-top.webp")
        print("texture", manifest["pizza-texture"])
    grain(OUT / "textures" / "grain.png")
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2))
