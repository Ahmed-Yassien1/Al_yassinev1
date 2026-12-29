import { createFileRoute } from "@tanstack/react-router";

const SOURCE = "https://raw.githubusercontent.com/rn0x/Adhkar-json/main/adhkar.json";
const AUDIO_BASE = "https://www.hisnmuslim.com/audio/ar/";

type RawItem = { id?: number; text?: string; count?: string | number };
type RawCategory = { id?: number; category?: string; filename?: string; array?: RawItem[] };

type Category = {
  id: number;
  category: string;
  audio: string | null;
  items: { text: string; count: number }[];
};

let cache: { at: number; data: Category[] } | undefined;
const TTL_MS = 6 * 60 * 60 * 1000;

function parseCount(value: unknown): number {
  const n = parseInt(String(value ?? "1").replace(/[^0-9]/g, ""), 10);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 1000) : 1;
}

function normalize(raw: RawCategory[]): Category[] {
  return raw
    .map((c, index) => ({
      id: typeof c.id === "number" ? c.id : index + 1,
      category: String(c.category ?? "").trim(),
      audio: c.filename ? `${AUDIO_BASE}${c.filename}.mp3` : null,
      items: (c.array ?? [])
        .map((a) => ({
          text: String(a.text ?? "")
            .replace(/\s+/g, " ")
            .trim(),
          count: parseCount(a.count),
        }))
        .filter((a) => a.text.length > 0),
    }))
    .filter((c) => c.category.length > 0 && c.items.length > 0);
}

export const Route = createFileRoute("/api/public/athkar")({
  server: {
    handlers: {
      GET: async () => {
        try {
          if (!cache || Date.now() - cache.at > TTL_MS) {
            const res = await fetch(SOURCE, { headers: { accept: "application/json" } });
            if (!res.ok) throw new Error(`source responded ${res.status}`);
            const raw = (await res.json()) as RawCategory[];
            cache = { at: Date.now(), data: normalize(raw) };
          }
          return new Response(JSON.stringify({ categories: cache.data }), {
            status: 200,
            headers: {
              "content-type": "application/json; charset=utf-8",
              "cache-control": "public, max-age=21600",
            },
          });
        } catch (error) {
          console.error(error);
          if (cache) {
            return new Response(JSON.stringify({ categories: cache.data, stale: true }), {
              status: 200,
              headers: { "content-type": "application/json; charset=utf-8" },
            });
          }
          return new Response(JSON.stringify({ categories: [], error: "unavailable" }), {
            status: 502,
            headers: { "content-type": "application/json; charset=utf-8" },
          });
        }
      },
    },
  },
});
