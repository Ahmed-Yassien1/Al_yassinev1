import { createFileRoute } from "@tanstack/react-router";

const ALLOWED_HOST_SUFFIXES = [
  ".mp3quran.net",
  ".quranicaudio.com",
  ".islamic.network",
  ".everyayah.com",
  ".radiojar.com",
  ".archive.org",
];
const ALLOWED_HOSTS_EXACT = new Set([
  "mp3quran.net",
  "www.mp3quran.net",
  "download.quranicaudio.com",
  "everyayah.com",
  "www.everyayah.com",
  "archive.org",
]);
function isAllowedHost(host: string) {
  if (ALLOWED_HOSTS_EXACT.has(host)) return true;
  return ALLOWED_HOST_SUFFIXES.some((s) => host.endsWith(s));
}

function safeFilename(value: string | null) {
  const fallback = "AlYaseen-audio.mp3";
  const cleaned = (value || fallback).replace(/[\\/:*?"<>|\r\n]/g, " ").trim().slice(0, 140);
  return cleaned || fallback;
}

export const Route = createFileRoute("/api/public/download")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { searchParams } = new URL(request.url);
        const rawUrl = searchParams.get("url") || "";
        const filename = safeFilename(searchParams.get("filename"));

        let target: URL;
        try {
          target = new URL(rawUrl);
        } catch {
          return new Response("Invalid URL", { status: 400 });
        }

        if (target.protocol !== "https:" || !isAllowedHost(target.hostname)) {
          return new Response("Download source not allowed", { status: 403 });
        }

        const upstream = await fetch(target.toString(), {
          headers: { "User-Agent": "AlYaseen/1.0" },
        });

        if (!upstream.ok || !upstream.body) {
          return new Response("Unable to fetch file", { status: 502 });
        }

        const headers = new Headers();
        headers.set("Content-Type", upstream.headers.get("Content-Type") || "audio/mpeg");
        const length = upstream.headers.get("Content-Length");
        if (length) headers.set("Content-Length", length);
        headers.set(
          "Content-Disposition",
          `attachment; filename="${encodeURIComponent(filename)}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
        );
        headers.set("Cache-Control", "private, max-age=3600");

        return new Response(upstream.body, { status: 200, headers });
      },
    },
  },
});