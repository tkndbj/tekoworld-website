/**
 * The shape of the Beat Bash page: which screenshots, levels and promises it shows, in what
 * order and in what colour. No words live here; they are in the dictionaries under
 * `beatBash`, keyed by the ids below, so an id added here and missing from a language fails
 * the build. Level names are the game's own and are the same in every language.
 *
 * Every number is the game's own (LevelCatalog, ComboLadder, TempoOvertime in the game
 * repository). Change them together with the game.
 */
import spire01 from "../../public/beat-bash/shot-spire_01.webp";
import spire02 from "../../public/beat-bash/shot-spire_02.webp";
import spire03 from "../../public/beat-bash/shot-spire_03.webp";
import spire04 from "../../public/beat-bash/shot-spire_04.webp";
import spire05 from "../../public/beat-bash/shot-spire_05.webp";
import spire06 from "../../public/beat-bash/shot-spire_06.webp";
import spire07 from "../../public/beat-bash/shot-spire_07.webp";
import spire09 from "../../public/beat-bash/shot-spire_09.webp";
import spire10 from "../../public/beat-bash/shot-spire_10.webp";
import spire13 from "../../public/beat-bash/shot-spire_13.webp";
import spire15 from "../../public/beat-bash/shot-spire_15.webp";
import drive01 from "../../public/beat-bash/shot-drive_01.webp";
import vertigo01 from "../../public/beat-bash/shot-vertigo_01.webp";

/** Frames of real runs (shot-<level>.webp, built by scripts/build-beat-bash-images.py). */
export const shots = {
  starlightSpire: spire01,
  phantomDrift: spire02,
  bassquake: spire03,
  breakneck: spire04,
  crescendo: spire05,
  odyssey: spire06,
  ironheart: spire07,
  jackpot: spire09,
  jadeSerpent: spire10,
  leviathan: spire13,
  kaleidofunk: spire15,
  sunsetDrive: drive01,
  gravityRiot: vertigo01,
} as const;

/** Levels in the catalogue: fifteen towers in Helix Tower, Sunset Drive and Gravity Riot. */
export const levelCount = 17;

/** The hero's stats strip; labels are `beatBash.hero.stats`, in this order. */
export const stats = [
  { value: String(levelCount), color: "var(--bb-yellow)" },
  { value: "3", color: "var(--bb-cyan)" },
  { value: "220", color: "var(--bb-pink)" },
  { value: "0", color: "var(--bb-violet)" },
] as const;

export const steps = [
  { id: "tap", n: "01", color: "var(--bb-cyan)", image: shots.crescendo },
  { id: "beat", n: "02", color: "var(--bb-pink)", image: shots.breakneck },
  { id: "combo", n: "03", color: "var(--bb-yellow)", image: shots.phantomDrift },
] as const;

/** The level cards, in catalogue order; `world` picks the card's world label. */
export const levels = [
  { id: "starlightSpire", name: "Starlight Spire", world: "helix", color: "var(--bb-cyan)", image: shots.starlightSpire },
  { id: "phantomDrift", name: "Phantom Drift", world: "helix", color: "var(--bb-violet)", image: shots.phantomDrift },
  { id: "bassquake", name: "Bassquake", world: "helix", color: "var(--bb-lime)", image: shots.bassquake },
  { id: "breakneck", name: "Breakneck", world: "helix", color: "var(--bb-cyan)", image: shots.breakneck },
  { id: "crescendo", name: "Crescendo", world: "helix", color: "var(--bb-yellow)", image: shots.crescendo },
  { id: "odyssey", name: "Odyssey", world: "helix", color: "var(--bb-lime)", image: shots.odyssey },
  { id: "ironheart", name: "Ironheart", world: "helix", color: "var(--bb-orange)", image: shots.ironheart },
  { id: "jackpot", name: "Jackpot", world: "helix", color: "var(--bb-yellow)", image: shots.jackpot },
  { id: "jadeSerpent", name: "Jade Serpent", world: "helix", color: "var(--bb-lime)", image: shots.jadeSerpent },
  { id: "leviathan", name: "Leviathan", world: "helix", color: "var(--bb-cyan)", image: shots.leviathan },
  { id: "kaleidofunk", name: "Kaleidofunk", world: "helix", color: "var(--bb-pink)", image: shots.kaleidofunk },
  { id: "sunsetDrive", name: "Sunset Drive", world: "sunset", color: "var(--bb-orange)", image: shots.sunsetDrive },
  { id: "gravityRiot", name: "Gravity Riot", world: "vertigo", color: "var(--bb-pink)", image: shots.gravityRiot },
] as const;

export const promises = [
  { id: "lives", color: "var(--bb-pink)" },
  { id: "sync", color: "var(--bb-cyan)" },
  { id: "ads", color: "var(--bb-yellow)" },
  { id: "fair", color: "var(--bb-lime)" },
  { id: "save", color: "var(--bb-violet)" },
  { id: "downloads", color: "var(--bb-orange)" },
] as const;
