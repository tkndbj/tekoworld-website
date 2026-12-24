"""
Builds every picture, song preview and level list the site takes from the two games.

  python scripts/build-art.py [gemfire] [beatbash] [audio]

Reads the game repositories beside this one on the desktop and never writes to them:
  ../GlimmerGrove   Gemfire's sprites (turrets, bosses, companions, gems, maps, logo)
  ../ballgame       Beat Bash's level covers, cube skins, grades, islands, logo, song previews

Everything is written at the size the layout uses, as WebP (songs as AAC). The Beat Bash level
list comes from the list the game itself publishes for a store release (LEVEL_LIST), so the site
shows the levels players can really open; its tempos are the game's own.
Needs Pillow, and ffmpeg for the songs.

The gameplay loops in public/video were cut by hand from recordings of real runs (540 px wide,
30 fps, no sound, about nine seconds): see the README.
"""
import json, os, subprocess, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
DESKTOP = os.path.join(HERE, "..", "..")
PUBLIC = os.path.join(HERE, "..", "public")
GEMFIRE = os.path.join(DESKTOP, "GlimmerGrove", "Assets", "Game", "Art")
BEATBASH = os.path.join(DESKTOP, "ballgame", "Assets", "_Project")
LEVEL_LIST = "https://content.tekostorage.com/beatdash/Android/unity-6000.7.0f1/index_1.0.18-23.json"

# Gemfire: colour per turret, so a row of them reads as the game's four colours.
TURRETS = ("bolt siphon beacon ember rime cleaver prism lance mortar spark leech lighthouse pyre "
           "glacier breaker spectrum harpoon howitzer arcstorm apex").split()
LEGENDARY = "ricochet tempest wellspring sunderer stasis pyroclast permafrost starfall railgun eclipse".split()
BOSSES = "gorgon sunlord thunder snare colossus clad caller".split()
KIT = "firepot mending surge stormcall wall gravityhole revive".split()

SKINS = ("neon galaxy gummy twister aquarium magma pumpkin outrun voxel chrono disco midas hellgate "
         "snake arcade heartbeat toxic vinyl kaleido spectrum singularity ferrofluid moody lantern").split()


def save(im, *path, q=84):
    out = os.path.join(PUBLIC, *path)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, "WEBP", quality=q, method=6)


def sprite(src, w, h, *path, q=86):
    """A transparent sprite: its empty margin cut off, fitted in w x h, centred on that canvas."""
    im = Image.open(src).convert("RGBA")
    im = im.crop(im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox())
    im.thumbnail((w, h), Image.LANCZOS)
    canvas = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    canvas.paste(im, ((w - im.width) // 2, h - im.height if h > w else (h - im.height) // 2))
    save(canvas, *path, q=q)


def logo(src, w, *path):
    im = Image.open(src).convert("RGBA")
    im = im.crop(im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox())
    save(im.resize((w, round(im.height * w / im.width)), Image.LANCZOS), *path, q=90)


def gemfire():
    art = lambda *p: os.path.join(GEMFIRE, *p)
    logo(art("Bg", "gemfire_logo.png"), 1000, "gemfire", "logo.webp")
    for i, t in enumerate(TURRETS):
        sprite(art("Siege", "Wards", f"{t}_{'rgby'[i % 4]}.png"), 160, 200, "gemfire", "turrets", f"{t}.webp")
    for t in LEGENDARY:
        sprite(art("Siege", "Wards", f"{t}.png"), 160, 200, "gemfire", "turrets", f"{t}.webp")
    for b in BOSSES:
        folder = art("Siege", b)
        first = sorted(f for f in os.listdir(folder) if f.endswith(".png"))[0]
        sprite(os.path.join(folder, first), 240, 390, "gemfire", "bosses", f"{b}.webp")
    for f in os.listdir(art("Companions", "Large")):
        if f.endswith(".png"):
            sprite(art("Companions", "Large", f), 240, 240, "gemfire", "companions", f[:-4] + ".webp")
    for k in KIT:
        sprite(art("Ui", "Utility", f"{k}.png"), 120, 120, "gemfire", "kit", f"{k}.webp")
    for name, f in {"red": "gem_r", "green": "gem_g", "blue": "gem_b", "yellow": "gem_y",
                    "prism": "gem_prism", "lance": "gem_lance_b", "stormglass": "gem_storm_r"}.items():
        sprite(art("Siege", f"{f}.png"), 144, 144, "gemfire", "gems", f"{name}.webp")
    chapters = os.path.join(GEMFIRE, "..", "..", "StreamingAssets", "Content", "chapters")
    for f in sorted(os.listdir(chapters)):
        if f.startswith("s") and f.endswith(".json"):
            body = json.load(open(os.path.join(chapters, f), encoding="utf-8"))
            strip = os.path.basename(body["mapStrips"][min(1, len(body["mapStrips"]) - 1)])
            im = Image.open(art("Map", os.path.splitext(strip)[0] + ".png")).convert("RGB")
            name = f.split("_", 1)[1][:-5]
            save(im.resize((540, 600), Image.LANCZOS), "gemfire", "maps", f"{name}.webp", q=80)


def beatbash():
    art = lambda *p: os.path.join(BEATBASH, "Art", *p)
    logo(art("UI", "Menu", "Logo", "logo.png"), 800, "beat-bash", "logo.webp")
    for f in ("neon_city", "skyway"):
        logo(art("Worlds", f"island_{f}.png"), 640, "beat-bash", f"island-{f}.webp")
    for g in "d c b a s splus splusplus".split():
        sprite(art("UI", "Game", f"grade_{g}.png"), 240, 200, "beat-bash", "grades", f"{g}.webp")
    for s in SKINS:
        sprite(art("Cosmetics", "Icons", f"skin_{s}.png"), 220, 220, "beat-bash", "skins", f"{s}.webp")

    req = urllib.request.Request(LEVEL_LIST, headers={"User-Agent": "Mozilla/5.0"})
    index = json.load(urllib.request.urlopen(req, timeout=30))
    title = lambda l: l.get("title") or l.get("displayName") or l.get("name")
    levels = [{"id": l["id"], "name": title(l), "world": "skyway" if l["id"].startswith("skyway") else "helix",
               "bpm": [l["bpmLow"], l["bpmHigh"]]} for l in index["levels"]]
    for l in levels:
        im = Image.open(art("Worlds", "Levels", f"level_{l['id']}.jpg")).convert("RGB")
        save(im.resize((560, 560), Image.LANCZOS), "beat-bash", "covers", f"{l['id']}.webp", q=80)
    with open(os.path.join(HERE, "..", "src", "lib", "beat-bash-levels.json"), "w", encoding="utf-8", newline="\n") as f:
        f.write("[\n" + ",\n".join("  " + json.dumps(l, ensure_ascii=False) for l in levels) + "\n]\n")
    print(len(levels), "levels")


def audio():
    levels = json.load(open(os.path.join(HERE, "..", "src", "lib", "beat-bash-levels.json"), encoding="utf-8"))
    out = os.path.join(PUBLIC, "beat-bash", "songs")
    os.makedirs(out, exist_ok=True)

    def one(l):
        src = os.path.join(BEATBASH, "Audio", "Previews", f"preview_{l['id']}.ogg")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-map", "0:a", "-c:a", "aac", "-b:a", "96k",
                        "-movflags", "+faststart", os.path.join(out, f"{l['id']}.m4a")], check=True)

    with ThreadPoolExecutor(8) as pool:
        list(pool.map(one, levels))


jobs = {"gemfire": gemfire, "beatbash": beatbash, "audio": audio}
for name in sys.argv[1:] or jobs:
    jobs[name]()
    print("built", name)
