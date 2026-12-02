import { describe, expect, it } from "bun:test";
import { ANIMALS } from "../src/data/animals";
import { getAnimalTrackProfile } from "../src/data/animalTracks";

describe("animal spoor guide", () => {
  it("provides a species-specific spoor profile for every collection animal", () => {
    for (const animal of ANIMALS) {
      const profile = getAnimalTrackProfile(animal.id, animal.name);
      expect(profile.source).toBe("species");
      expect(profile.note.length).toBeGreaterThan(0);
      expect(profile.kind).not.toBe("unclassified");
    }
  });

  it("provides a broad but recognizable spoor guide for an AI-only animal", () => {
    const profile = getAnimalTrackProfile("ai-african-wildcat", "African Wildcat");
    expect(profile.kind).toBe("cat");
    expect(profile.source).toBe("animal-group");
    expect(profile.note).toContain("cat-group");
  });

  it("still shows a cautious reference for an AI discovery without a known track group", () => {
    const profile = getAnimalTrackProfile("ai-unknown-discovery", "Unknown Discovery");
    expect(profile.kind).toBe("unclassified");
    expect(profile.source).toBe("unclassified");
    expect(profile.note).toContain("general reference only");
  });
});