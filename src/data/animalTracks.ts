// Real spoor photos (Wikimedia Commons) where a verified track photo exists,
// plus a field-guide description of every species' footprint.
import aardvark from "@/assets/tracks/aardvark.jpg";
import hyena from "@/assets/tracks/hyena.jpg";
import impala from "@/assets/tracks/impala.jpg";
import lion from "@/assets/tracks/lion.jpg";
import leopardTortoise from "@/assets/tracks/leopard-tortoise.jpg";
import { ANIMALS } from "@/data/animals";

export const ANIMAL_TRACKS: Record<string, string> = {
  aardvark,
  hyena,
  impala,
  lion,
  "leopard-tortoise": leopardTortoise,
};

export const ANIMAL_TRACK_NOTES: Record<string, string> = {
  leopard: "Round cat print about 9 cm wide: four toes, no claw marks, and a three-lobed heel pad.",
  pangolin: "Walks on its hind legs, leaving small oval prints with the tail dragging a line between them.",
  lion: "Large round cat print up to 12 cm wide, four teardrop toes, no claws and a broad three-lobed pad.",
  "wild-dog": "Dog-like print about 7 cm long with four toes and clear claw marks; the two middle toes are joined at the base.",
  cheetah: "Narrower than a leopard's print, and the blunt claws usually show because cheetahs can't fully retract them.",
  aardvark: "Spade-like prints showing four toes in front and five behind, often next to fresh digging.",
  caracal: "Small round cat print about 5 cm wide with four toes and no claw marks.",
  "black-rhino": "Three rounded toes around a large pad about 22 cm across; the rear edge of the pad is curved.",
  serval: "Small cat print about 4–5 cm with long, oval toes, often found in damp grass near water.",
  hyena: "Four toes with blunt claw marks; the front feet are clearly larger than the back feet.",
  "honey-badger": "Five toes with long claw marks on the front feet; it walks with a pigeon-toed shuffle.",
  sable: "Large pointed hoof prints about 9 cm long, heavier and blunter at the tip than a kudu's.",
  roan: "Similar to sable — broad cloven hoof about 9–10 cm with rounded tips.",
  porcupine: "Five-toed prints with a pebbly sole texture; quills sometimes scratch the ground behind.",
  "white-rhino": "Three-toed print up to 30 cm wide; the rear of the pad has a notch, unlike the black rhino's.",
  crocodile: "Five-toed front and four-toed webbed back prints, either side of a deep tail-drag groove.",
  elephant: "Huge round prints up to 50 cm across with a cracked, crazy-paving pattern in the sole.",
  hippo: "Four rounded toes spread like a clover, about 25 cm wide, on well-worn paths leading to water.",
  eland: "Big, rounded cloven hoof up to 12 cm — the largest antelope track, often splayed apart.",
  jackal: "Small oval dog print about 5 cm with four toes and claw marks; the two front toes lie close together.",
  klipspringer: "Tiny, blunt, rounded hooves about 3 cm long — it walks on its hoof tips on rocky ground.",
  ostrich: "Huge two-toed bird print about 20 cm long; only the big inner toe really presses into the sand.",
  buffalo: "Large rounded cloven hoof about 13 cm wide, similar to cattle, usually in big herds.",
  nyala: "Pointed, heart-shaped cloven hoof about 6 cm long, often in thick riverside bush.",
  waterbuck: "Broad, slightly splayed cloven hoof about 8 cm long, near rivers and dams.",
  giraffe: "Large, square-tipped cloven hoof up to 20 cm long, with a long gap between prints.",
  bushbuck: "Neat, narrow cloven hoof about 5 cm long with pointed tips.",
  duiker: "Small pointed cloven hoof about 4 cm, leaving narrow heart-shaped marks.",
  kudu: "Long, pointed heart-shaped hoof about 8 cm; bulls leave noticeably larger prints.",
  wildebeest: "Blocky cloven hoof about 9 cm, wider at the front, usually in large trampled herds.",
  baboon: "Hand-like prints: a long human-like palm with five fingers and a thumb set to the side.",
  zebra: "Single round hoof about 12 cm, like a small horse's — no split in the middle.",
  vervet: "Tiny hand-shaped prints with five slender fingers, often under fruiting trees.",
  warthog: "Small rounded cloven hoof with two dewclaw dots behind it, often by burrows and wallows.",
  impala: "Neat, pointed heart-shaped hoof about 5 cm long — the most common track in the bushveld.",
  "fishing-owl": "Owl prints show two toes pointing forward and two back (X-shaped); this owl has spiky, bare soles.",
  "black-mamba": "No footprints — a smooth, wavy S-shaped trail through loose sand.",
  "rock-python": "A broad, straight caterpillar-like trail; pythons often move in a straight line.",
  chameleon: "Tiny paired tong-like prints in a slow, careful line, with an occasional tail mark.",
  "ground-hornbill": "Big three-toed forward-facing bird prints, about 10 cm, walking in a steady stride.",
  "saddle-billed-stork": "Long three-toed prints with a small back toe, found in mud along rivers and pans.",
  "puff-adder": "A wide, straight trail like a tyre track — puff adders move by creeping forward in a line.",
  "kori-bustard": "Three short, thick forward toes and no back toe, in a slow walking line.",
  "nile-monitor": "Five-toed prints with long claws on either side of a sweeping tail mark.",
  "fish-eagle": "Large prints with three forward toes and one back toe, with deep talon marks, near water.",
  marabou: "Large three-toed prints with a short back toe, often around carcasses and rubbish sites.",
  "leopard-tortoise": "Two rows of stubby round prints with a dragging shell mark, heading straight through the veld.",
  "lilac-breasted-roller": "Rarely seen on the ground — tiny prints with two toes forward and one back.",
  guineafowl: "Three-toed bird prints about 6 cm, in busy, crisscrossing flocks along roads.",
};

export type AnimalTrackKind =
  | "cat"
  | "canine"
  | "hyena"
  | "hoof"
  | "elephant"
  | "rhino"
  | "hippo"
  | "primate"
  | "bird"
  | "reptile"
  | "snake"
  | "tortoise"
  | "paw"
  | "unclassified";

export interface AnimalTrackProfile {
  kind: AnimalTrackKind;
  note: string;
  sizeCm: string | null;
  source: "species" | "animal-group" | "unclassified";
}

const TRACK_KIND_BY_ID: Record<string, AnimalTrackKind> = {
  leopard: "cat",
  pangolin: "paw",
  lion: "cat",
  "wild-dog": "canine",
  cheetah: "cat",
  aardvark: "paw",
  caracal: "cat",
  "black-rhino": "rhino",
  serval: "cat",
  hyena: "hyena",
  "honey-badger": "paw",
  sable: "hoof",
  roan: "hoof",
  porcupine: "paw",
  "white-rhino": "rhino",
  crocodile: "reptile",
  elephant: "elephant",
  hippo: "hippo",
  eland: "hoof",
  jackal: "canine",
  klipspringer: "hoof",
  ostrich: "bird",
  buffalo: "hoof",
  nyala: "hoof",
  waterbuck: "hoof",
  giraffe: "hoof",
  bushbuck: "hoof",
  duiker: "hoof",
  kudu: "hoof",
  wildebeest: "hoof",
  baboon: "primate",
  zebra: "hoof",
  vervet: "primate",
  warthog: "hoof",
  impala: "hoof",
  "fishing-owl": "bird",
  "black-mamba": "snake",
  "rock-python": "snake",
  chameleon: "reptile",
  "ground-hornbill": "bird",
  "saddle-billed-stork": "bird",
  "puff-adder": "snake",
  "kori-bustard": "bird",
  "nile-monitor": "reptile",
  "fish-eagle": "bird",
  marabou: "bird",
  "leopard-tortoise": "tortoise",
  "lilac-breasted-roller": "bird",
  guineafowl: "bird",
};

const ANIMAL_GROUP_NOTES: Partial<Record<AnimalTrackKind, string>> = {
  cat: "General cat-group spoor: four rounded toes and a broad heel pad, usually without claw marks. This is a group-level guide, not a species-specific measurement.",
  canine: "General dog-family spoor: four toes with claw marks and a triangular heel pad. Check the stride and print size before identifying the species.",
  hyena: "General hyena-family spoor: four toes with blunt claw marks and a broad heel pad. This group-level sketch is not species-specific.",
  hoof: "General cloven-hoof spoor: two separate halves with pointed front tips. Compare the size and stride with a local field guide to identify the species.",
  elephant: "General elephant spoor: a very large, rounded foot with a curved row of small nail marks near the front edge.",
  rhino: "General rhino spoor: a broad pad with three rounded toes visible at the front. Exact size and shape vary by species.",
  hippo: "General hippo spoor: a broad pad with four toes spread around its front edge, often found on paths between water and grazing areas.",
  primate: "General primate spoor: a hand-like print with five digits; the thumb placement and stride help distinguish species.",
  bird: "General bird spoor: three forward toes and a shorter rear toe. Toe length and webbing vary widely between bird species.",
  reptile: "General reptile spoor: small clawed feet often appear beside a tail or body-drag line. Exact toe count varies by species.",
  snake: "Snakes leave no footprints. Look for a winding body trail in loose sand; the pattern changes with the way the snake moved.",
  tortoise: "General tortoise spoor: short, clawed feet leave paired marks, sometimes with a faint shell or tail drag between them.",
  paw: "General small-mammal spoor: a compact paw mark. This group-level sketch is not a confirmed species-specific track.",
  unclassified:
    "This AI-identified animal is not matched to a species-specific spoor record yet. The sketch is a general reference only; ask a local guide to confirm the track.",
};

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

function inferTrackKind(name: string, scientificName?: string): AnimalTrackKind {
  const label = `${name} ${scientificName ?? ""}`.toLowerCase();
  if (/snake|serpent|mamba|python|adder|viper|cobra|boa\b/.test(label)) return "snake";
  if (/tortoise|turtle|testudo|stigmochelys/.test(label)) return "tortoise";
  if (/crocodile|alligator|caiman|monitor lizard|varanus|chameleon|lizard|gecko/.test(label))
    return "reptile";
  if (/bird|eagle|owl|stork|hornbill|bustard|roller|guineafowl|ostrich|falcon|vulture|weaver/.test(label))
    return "bird";
  if (/primate|monkey|baboon|vervet|ape|lemur|chimpanzee|gorilla/.test(label)) return "primate";
  if (/elephant|loxodonta|elephas/.test(label)) return "elephant";
  if (/rhinoceros|rhino|ceratotherium|diceros/.test(label)) return "rhino";
  if (/hippo|hippopotamus/.test(label)) return "hippo";
  if (/hyena|hyaena|crocuta|aardwolf|proteles/.test(label)) return "hyena";
  if (/cat|leopard|lion|cheetah|serval|caracal|panthera|felis|acinonyx/.test(label)) return "cat";
  if (/dog|jackal|wolf|fox|canid|canis|lycaon|vulpes|otocyon/.test(label)) return "canine";
  if (/antelope|gazelle|kudu|impala|giraffe|buffalo|wildebeest|zebra|warthog|boar|deer|goat|sheep|eland|bovid|equid|hoof/.test(label))
    return "hoof";
  if (/mammal|rodent|badger|aardvark|pangolin|porcupine|squirrel|hare|rabbit|mongoose|otter/.test(label))
    return "paw";
  return "unclassified";
}

function extractSize(note: string): string | null {
  const match = note.match(/\d+(?:[.–-]\d+)?\s*cm/i)?.[0];
  return match?.replace(/\s+/g, " ") ?? null;
}

/** Supplies a species-specific guide where known and a cautious group guide for AI discoveries. */
export function getAnimalTrackProfile(
  id: string,
  name: string,
  scientificName?: string,
): AnimalTrackProfile {
  const normalizedName = normalize(name);
  const normalizedId = normalize(id.replace(/^ai-/, ""));
  const knownId = Object.keys(ANIMAL_TRACK_NOTES).find(
    (candidate) => normalize(candidate) === normalizedId,
  );
  const namedKnownId = Object.keys(ANIMAL_TRACK_NOTES).find(
    (candidate) => normalize(candidate) === normalizedName,
  );
  const namedKnownAnimal = ANIMALS.find((animal) => normalize(animal.name) === normalizedName);
  const speciesId = knownId ?? namedKnownId ?? namedKnownAnimal?.id;
  const note = speciesId ? ANIMAL_TRACK_NOTES[speciesId] : undefined;
  const kind =
    (speciesId ? TRACK_KIND_BY_ID[speciesId] : undefined) ?? inferTrackKind(name, scientificName);
  const resolvedKind: AnimalTrackKind = kind ?? "unclassified";
  const source = note ? "species" : resolvedKind === "unclassified" ? "unclassified" : "animal-group";
  const resolvedNote =
    note ?? ANIMAL_GROUP_NOTES[resolvedKind] ?? ANIMAL_GROUP_NOTES.unclassified ?? "";

  return {
    kind: resolvedKind,
    note: resolvedNote,
    sizeCm: extractSize(resolvedNote),
    source,
  };
}
