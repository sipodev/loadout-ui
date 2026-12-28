import { useEffect, useState } from "react";
import { z } from "zod";

export const statuses = [
  { value: "playing", label: "Playing" },
  { value: "next", label: "Up next" },
  { value: "finished", label: "Finished" },
] as const;

export const platforms = [
  { value: "pc", label: "PC" },
  { value: "console", label: "Console" },
  { value: "handheld", label: "Handheld" },
  { value: "phone", label: "Phone" },
] as const;

export const gameSchema = z.object({
  title: z.string().trim().min(1, "Enter the game's title."),
  platform: z.enum(["pc", "console", "handheld", "phone"], "Pick a platform."),
  status: z.enum(["playing", "next", "finished"]),
  notes: z.string().trim().max(200, "Keep notes under 200 characters."),
  coop: z.boolean(),
});

export type GameDetails = z.infer<typeof gameSchema>;
export type Status = GameDetails["status"];
export type Game = GameDetails & { id: string };

const samples: Game[] = [
  {
    id: "sample-1",
    title: "Lantern Keep",
    platform: "pc",
    status: "playing",
    notes: "Stuck on the bell tower. Try the side door with the brass key.",
    coop: false,
  },
  {
    id: "sample-2",
    title: "Tiny Orbit",
    platform: "handheld",
    status: "playing",
    notes: "",
    coop: false,
  },
  {
    id: "sample-3",
    title: "Moss & Marrow",
    platform: "console",
    status: "next",
    notes: "Start this one with Eva.",
    coop: true,
  },
  {
    id: "sample-4",
    title: "Last Bus to Harbour",
    platform: "phone",
    status: "finished",
    notes: "Short and lovely. The second ending is better.",
    coop: false,
  },
];

const savedGames = z.array(gameSchema.extend({ id: z.string() }));

function load(): Game[] {
  try {
    return savedGames.parse(JSON.parse(localStorage.getItem("games") ?? ""));
  } catch {
    // Nothing saved yet, or it can't be read.
    return samples;
  }
}

/** The list of games, kept in this browser. */
export function useGames() {
  const [games, setGames] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem("games", JSON.stringify(games));
    } catch {
      // Storage can be turned off. The list then lasts until the page reloads.
    }
  }, [games]);

  return {
    games,
    add: (details: GameDetails) =>
      setGames((current) => [{ ...details, id: crypto.randomUUID() }, ...current]),
    update: (id: string, details: Partial<GameDetails>) =>
      setGames((current) =>
        current.map((game) => (game.id === id ? { ...game, ...details } : game)),
      ),
    remove: (id: string) => setGames((current) => current.filter((game) => game.id !== id)),
    /** Puts a removed game back where it was in the list. */
    restore: (game: Game, index: number) =>
      setGames((current) => current.toSpliced(index, 0, game)),
  };
}
