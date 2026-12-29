import { createFileRoute } from "@tanstack/react-router";
import { RECITER_BY_ID, RECITER_CATALOG } from "@/lib/reciter-catalog";

const SOURCE = "https://api.quran.com/api/v4";
const CACHE_MS = 6 * 60 * 60 * 1000;
const RECITER_IDS = new Set<number>(RECITER_CATALOG.map(({ id }) => id));

type Reciter = { id: number; name: string; style: string | null };
type AudioFile = { chapter_id: number; audio_url: string };
let recitersCache: { at: number; data: Reciter[] } | undefined;
const audioCache = new Map<number, { at: number; data: AudioFile[] }>();

function jsonResponse(data: unknown, maxAge: number) {
  return Response.json(data, {
    headers: { "cache-control": `public, max-age=${maxAge}` },
  });
}

export const Route = createFileRoute("/api/public/reciters")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const readerParam = url.searchParams.get("reader");

        try {
          if (readerParam !== null) {
            const readerId = Number(readerParam);
            if (!/^\d{1,3}$/.test(readerParam) || !RECITER_IDS.has(readerId)) {
              return Response.json({ error: "invalid_reader" }, { status: 400 });
            }

            let audioFiles = audioCache.get(readerId);
            if (!audioFiles || Date.now() - audioFiles.at > CACHE_MS) {
              const response = await fetch(`${SOURCE}/chapter_recitations/${readerId}`, {
                headers: { accept: "application/json" },
              });
              if (!response.ok) throw new Error(`Quran.com responded ${response.status}`);
              const payload = (await response.json()) as { audio_files?: AudioFile[] };
              const data = (payload.audio_files ?? []).filter(
                (item) => Number.isInteger(item.chapter_id) && item.audio_url?.startsWith("https://"),
              );
              if (!data.length) throw new Error("No chapter audio was returned");
              audioFiles = { at: Date.now(), data };
              audioCache.set(readerId, audioFiles);
            }

            return jsonResponse(
              { surahs: audioFiles.data.map(({ chapter_id, audio_url }) => ({ id: chapter_id, url: audio_url })) },
              21600,
            );
          }

          if (!recitersCache || Date.now() - recitersCache.at > CACHE_MS) {
            const response = await fetch(`${SOURCE}/resources/chapter_reciters?language=ar`, {
              headers: { accept: "application/json" },
            });
            if (!response.ok) throw new Error(`Quran.com responded ${response.status}`);
            const payload = (await response.json()) as {
              reciters?: { id: number; name?: string; style?: { name?: string } | null }[];
            };
            const data = (payload.reciters ?? [])
              .filter((item) => RECITER_IDS.has(item.id))
              .map((item) => ({
                id: item.id,
                name: RECITER_BY_ID.get(item.id)?.name ?? item.name ?? "قارئ قرآن كريم",
                style: item.style?.name ?? null,
              }));
            if (!data.length) throw new Error("No reciters were returned");
            recitersCache = { at: Date.now(), data };
          }

          return jsonResponse({ reciters: recitersCache.data }, 21600);
        } catch (error) {
          console.error("Unable to load Quran.com reciters", error);
          return Response.json({ error: "reciters_unavailable" }, { status: 502 });
        }
      },
    },
  },
});