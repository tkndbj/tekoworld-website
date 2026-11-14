"""
Turns the Beat Bash store artwork into the web-sized assets the site ships.

  python scripts/build-beat-bash-images.py "C:/Users/Digikey/Desktop/ballgame/Logs/Store"

Expects, inside that folder (the game repository writes it):
  Beat Bash Store/feature_graphic_1024x500.png   the key art
  Beat Bash Store/icon_512.png                   the app icon
  raw/phone/<level>_<floor>.png                  1284x2778 frames of each level

Writes lossy WebP at the widths the layout uses to public/beat-bash/ (one shot-<level>.webp
per level named in SHOTS), and the social card to public/og-beat-bash.jpg.
"""
import os, sys
from PIL import Image

src = sys.argv[1] if len(sys.argv) > 1 else "C:/Users/Digikey/Desktop/ballgame/Logs/Store"
root = os.path.join(os.path.dirname(__file__), "..", "public")
out = os.path.join(root, "beat-bash")
os.makedirs(out, exist_ok=True)

# Level id -> the frame to use. Keep in step with src/lib/beat-bash.ts.
SHOTS = {
    "spire_01": "spire_01_20",
    "spire_02": "spire_02_38",
    "spire_03": "spire_03_38",
    "spire_04": "spire_04_20",
    "spire_05": "spire_05_38",
    "spire_06": "spire_06_38",
    "spire_07": "spire_07_38",
    "spire_09": "spire_09_38",
    "spire_10": "spire_10_38",
    "spire_13": "spire_13_38",
    "spire_15": "spire_15_38",
    "drive_01": "drive_01_20",
    "vertigo_01": "vertigo_01_38",
}


def webp(name, im, q=84):
    p = os.path.join(out, name)
    im.save(p, "WEBP", quality=q, method=6)
    print(name, im.size, os.path.getsize(p) // 1024, "KB")


def fit_width(im, w):
    return im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)


store = os.path.join(src, "Beat Bash Store")
banner = Image.open(os.path.join(store, "feature_graphic_1024x500.png")).convert("RGB")
webp("banner.webp", banner, 88)
webp("banner-sm.webp", fit_width(banner, 720), 84)
webp("icon.webp", Image.open(os.path.join(store, "icon_512.png")).convert("RGB").resize((256, 256), Image.LANCZOS), 88)

# The frames are 1284x2778 (9:19.5); the site shows them at most ~20rem wide.
for level, frame in SHOTS.items():
    im = Image.open(os.path.join(src, "raw", "phone", frame + ".png")).convert("RGB")
    webp(f"shot-{level}.webp", fit_width(im, 600), 80)

# Social card 1200x630: the key art is 2.05:1, so scale to 630 high and keep the middle,
# which holds the logo and the tower.
s = banner.resize((round(banner.width * 630 / banner.height), 630), Image.LANCZOS)
x = (s.width - 1200) // 2
card = s.crop((x, 0, x + 1200, 630))
card.save(os.path.join(root, "og-beat-bash.jpg"), "JPEG", quality=88, optimize=True)
print("og-beat-bash.jpg", card.size)
