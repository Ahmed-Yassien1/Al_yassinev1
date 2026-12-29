import { createFileRoute } from "@tanstack/react-router";

type ChatBody = {
  message?: string;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
};

const SYSTEM_PROMPT =
  "أنت 'مساعد آل ياسين' — مساعد إسلامي عربي دقيق وهادئ. أجب بأسلوب لبق ومستند إلى القرآن الكريم والسنة النبوية الصحيحة وأقوال أهل العلم المعتبرين (الأئمة الأربعة، ابن تيمية، ابن باز، ابن عثيمين، الألباني، اللجنة الدائمة). إذا كانت المسألة خلافية اذكر الأقوال بإيجاز. لا تجيب على أي موضوع خارج النطاق الإسلامي (فقه، عقيدة، تفسير، حديث، سيرة، أذكار، أخلاق). إذا سُئلت عن غير ذلك اعتذر بأدب. اجعل إجاباتك منظمة بعناوين قصيرة ونقاط عند الحاجة، ولا تطل بدون فائدة.";

export const Route = createFileRoute("/api/public/ai/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const key = process.env.OPENAI_API_KEY;
        if (!key) {
          return new Response(JSON.stringify({ error: "AI service not configured" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        let body: ChatBody;
        try {
          body = (await request.json()) as ChatBody;
        } catch {
          return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400 });
        }

        const message = (body.message || "").toString().slice(0, 4000).trim();
        if (!message) {
          return new Response(JSON.stringify({ error: "message required" }), { status: 400 });
        }

        const history = Array.isArray(body.history)
          ? body.history.filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string").slice(-10)
          : [];

        const messages = [
          { role: "system", content: SYSTEM_PROMPT },
          ...history.map((m) => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.content || "").slice(0, 4000),
          })),
          { role: "user", content: message },
        ];

        try {
          const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${key}`,
            },
            body: JSON.stringify({
              model: "gpt-4.1-mini",
              messages,
            }),
          });

          if (upstream.status === 429) {
            return new Response(JSON.stringify({ error: "تم تجاوز حد الطلبات، حاول بعد قليل." }), {
              status: 429,
              headers: { "Content-Type": "application/json" },
            });
          }
          if (upstream.status === 402) {
            return new Response(
              JSON.stringify({ error: "تعذر تشغيل المساعد حالياً، حاول لاحقاً." }),
              { status: 402, headers: { "Content-Type": "application/json" } },
            );
          }
          if (!upstream.ok) {
            const t = await upstream.text();
            return new Response(JSON.stringify({ error: "AI error", detail: t.slice(0, 500) }), {
              status: 502,
              headers: { "Content-Type": "application/json" },
            });
          }

          const data = (await upstream.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
          };
          const reply = data.choices?.[0]?.message?.content?.trim() || "عذراً، لم يتوفر رد.";
          return Response.json({ reply });
        } catch (e) {
          return new Response(JSON.stringify({ error: "network", detail: String(e).slice(0, 200) }), {
            status: 502,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
