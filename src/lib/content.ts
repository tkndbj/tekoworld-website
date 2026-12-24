/**
 * The shape of the Gemfire page: which chapters, turrets, kit, bosses and companions it shows,
 * and in what order. No words live here.
 *
 * The names are the game's own, in the game's own translation, generated into
 * `src/i18n/game-text.ts` by `scripts/sync-game-text.py`; the site's descriptions of them are
 * in the dictionaries. The ids below are the keys of both, and the file names of the sprites
 * scripts/build-art.py cuts from the game.
 */

export const chapters = [
  "thornwatch", "broodmarch", "barrowfell", "ashenhold", "thundercrag", "dustcrown", "bonereach",
  "cloudkeep", "cogspire", "windwreck", "neonhaven", "ironbastion", "wyrmforge", "rustwaste",
  "cinderworks", "anchorhold",
] as const;

export const bosses = ["gorgon", "colossus", "sunlord", "clad", "thunder", "caller", "snare"] as const;

/** Every turret, tier by tier, in the order the game unlocks them. */
export const turretTiers = [
  ["bolt", "siphon", "beacon", "ember", "rime", "cleaver", "prism", "lance", "mortar", "spark"],
  ["leech", "lighthouse", "pyre", "glacier", "breaker", "spectrum", "harpoon", "howitzer", "arcstorm", "apex"],
  ["ricochet", "tempest", "wellspring", "sunderer", "stasis", "pyroclast", "permafrost", "starfall", "railgun", "eclipse"],
] as const;

/** The consumables - what the game calls the Kit. */
export const kit = ["firepot", "mending", "surge", "stormcall", "wall", "gravityhole", "revive"] as const;

/** Special gems that appear on the board. */
export const charms = ["prism", "lance", "stormglass"] as const;

export const companions = [
  "monarch", "sprocket", "thistle", "puff", "boulder", "timber", "cinder", "quill", "dewdrop", "toadstool",
  "thorn", "shell", "peep", "marrow", "saffron", "tadpole", "wisp", "clementine", "pebble", "bramble",
  "indigo", "button", "gourd", "fizz", "olive", "frond", "coral", "flit", "plum", "sorrel", "rust",
] as const;

export const steps = [
  { id: "match", clip: "gemfire-match" },
  { id: "power", clip: "gemfire-power" },
  { id: "defend", clip: "gemfire-boss" },
] as const;

export const promises = ["ads", "offline", "save", "grind", "chat", "phone"] as const;

/** The figures under the hero; their labels are `gemfire.hero.stats`, in this order. */
export const stats = ["200+", "30", "31", "0"] as const;
