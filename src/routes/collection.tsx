import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AnimalCard } from "@/components/AnimalCard";
import { ScreenShell } from "@/components/ScreenShell";
import { ANIMALS, RARITY_ORDER, TOTAL_ANIMALS } from "@/data/animals";
import { ANIMAL_FACTS } from "@/data/animalFacts";
import { ANIMAL_PHOTOS } from "@/data/animalPhotos";
import { AnimalTrackIllustration } from "@/components/AnimalTrackIllustration";
import { ANIMAL_TRACK_NOTES, ANIMAL_TRACKS, getAnimalTrackProfile } from "@/data/animalTracks";
import { Lightbulb, PawPrint, X } from "lucide-react";
import { AI_ANIMAL_RARITY, isAiAnimalId } from "@/data/discovered";
import { useGameSession } from "@/hooks/useGameSession";
import { getPhotoUrl, listMyIdentifications } from "@/services/identifyService";
import type { Animal, Rarity } from "@/types";
import { formatPoints } from "@/utils/format";
import { getDeviceId } from "@/utils/session";

export const Route = createFileRoute("/collection")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "My Collection — WildQuest" },
      {
        name: "description",
        content:
          "Your personal wildlife checklist: every South African species you have spotted, grouped by rarity.",
      },
      { property: "og:title", content: "My Collection — WildQuest" },
      {
        property: "og:description",
        content: "Unlock every Kruger mammal, bird and reptile to complete your safari checklist.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Collection,
});

function Collection() {
  const navigate = useNavigate();
  const state = useGameSession();
  const [photos, setPhotos] = useState<Record<string, string>>({});
  const [aiFacts, setAiFacts] = useState<Record<string, string>>({});
  const [aiScientificNames, setAiScientificNames] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<Animal | null>(null);

  useEffect(() => {
    if (state.ready && !state.session) navigate({ to: "/" });
  }, [state.ready, state.session, navigate]);

  // Photos the player took for their AI-identified animals, keyed by animal name.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const rows = await listMyIdentifications(getDeviceId());
        const map: Record<string, string> = {};
        const facts: Record<string, string> = {};
        const scientificNames: Record<string, string> = {};
        await Promise.all(
          rows.map(async (row) => {
            const key = row.animal_name.toLowerCase();
            if (row.scientific_name && !scientificNames[key]) {
              scientificNames[key] = row.scientific_name;
            }
            if (!row.image_path) return;
            const fact = row.interesting_facts?.[0];
            if (fact && !facts[key]) facts[key] = fact;
            if (map[key]) return;
            const url = await getPhotoUrl(row.image_path);
            if (url) map[key] = url;
          }),
        );
        if (!cancelled) {
          setPhotos(map);
          setAiFacts(facts);
          setAiScientificNames(scientificNames);
        }
      } catch {
        /* photos are non-critical */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  /** AI-identified animals become collection cards in their own rarity band. */
  const discovered = useMemo<Animal[]>(() => {
    const byId = new Map<string, Animal>();
    for (const sighting of state.mySightings) {
      if (!isAiAnimalId(sighting.animal_id) || byId.has(sighting.animal_id)) continue;
      byId.set(sighting.animal_id, {
        id: sighting.animal_id,
        name: sighting.animal_name,
        points: sighting.points,
        rarity: (sighting.rarity as Rarity) ?? AI_ANIMAL_RARITY,
        image: "📸",
      });
    }
    return Array.from(byId.values());
  }, [state.mySightings]);

  const found = ANIMALS.filter((a) => state.verifiedAnimalIds.has(a.id)).length;
  const trackProfile = selected
    ? getAnimalTrackProfile(
        selected.id,
        selected.name,
        aiScientificNames[selected.name.toLowerCase()],
      )
    : null;

  return (
    <ScreenShell
      title="Collection"
      subtitle={`${found} of ${TOTAL_ANIMALS} verified${
        discovered.length ? ` · ${discovered.length} AI finds` : ""
      } · ${formatPoints(state.myScore)} pts`}
      online={state.online}
      pendingCount={state.pendingCount}
      lastSynced={state.lastSynced}
    >
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <motion.div
          className="h-full rounded-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${(found / TOTAL_ANIMALS) * 100}%` }}
          transition={{ duration: 0.6 }}
        />
      </div>



      <p className="mt-3 text-xs text-muted-foreground">
        Tap an animal you've spotted to reveal an interesting fact.
      </p>

      {RARITY_ORDER.map((rarity) => {
        const animals = ANIMALS.filter((animal) => animal.rarity === rarity);
        const extras = discovered.filter((animal) => animal.rarity === rarity);
        const unlocked = animals.filter((a) => state.verifiedAnimalIds.has(a.id)).length;
        return (
          <section key={rarity} className="mt-6">
            <div className="mb-2 flex items-baseline justify-between">
              <h2 className="display text-xl tracking-wide">{rarity}</h2>
              <span className="text-xs text-muted-foreground">
                {unlocked + extras.length}/{animals.length + extras.length}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {animals.map((animal) => (
                <AnimalCard
                  key={animal.id}
                  animal={animal}
                  spotted={state.verifiedAnimalIds.has(animal.id)}
                  mode="collection"
                  onSelect={setSelected}
                />
              ))}
              {extras.map((animal) => (
                <AnimalCard
                  key={animal.id}
                  animal={animal}
                  spotted
                  mode="collection"
                  photoUrl={photos[animal.name.toLowerCase()]}
                  onSelect={setSelected}
                />
              ))}
            </div>
          </section>
        );
      })}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-background/80 p-4 sm:items-center"
          style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="surface w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {(photos[selected.name.toLowerCase()] ?? ANIMAL_PHOTOS[selected.id]) ? (
              <img
                src={photos[selected.name.toLowerCase()] ?? ANIMAL_PHOTOS[selected.id]}
                alt={selected.name}
                className="h-48 w-full object-cover"
              />
            ) : null}
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="display text-2xl">{selected.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {selected.rarity} · {selected.points} pts
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setSelected(null)}
                  className="rounded-full bg-secondary p-2 text-muted-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="mt-3 flex items-start gap-2 rounded-2xl bg-secondary/60 p-3">
                <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
                <p className="text-sm text-foreground">
                  {ANIMAL_FACTS[selected.id] ??
                    aiFacts[selected.name.toLowerCase()] ??
                    "A rare find — keep exploring to learn more about this species."}
                </p>
              </div>
              <div className="mt-3 rounded-2xl bg-secondary/60 p-3">
                <div className="flex items-center gap-2">
                  <PawPrint className="size-4 shrink-0 text-primary" />
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Spoor · footprint
                  </p>
                </div>
                {trackProfile ? (
                  <AnimalTrackIllustration
                    animalName={selected.name}
                    kind={trackProfile.kind}
                    sizeCm={trackProfile.sizeCm}
                  />
                ) : null}
                {ANIMAL_TRACKS[selected.id] ? (
                  <img
                    src={ANIMAL_TRACKS[selected.id]}
                    alt={`${selected.name} spoor reference photo`}
                    loading="lazy"
                    className="mt-2 h-24 w-full rounded-lg bg-background object-contain"
                  />
                ) : null}
                {trackProfile?.source !== "species" ? (
                  <p className="mt-2 text-[10px] font-medium uppercase text-muted-foreground">
                    {trackProfile?.source === "unclassified"
                      ? "General spoor reference · species not matched"
                      : "Animal-group spoor reference"}
                  </p>
                ) : null}
                <p className="mt-2 text-sm text-foreground">
                  {trackProfile?.note ?? ANIMAL_TRACK_NOTES[selected.id] ?? "Track guide not available."}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </ScreenShell>
  );
}
