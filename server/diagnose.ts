import { TRPCError } from "@trpc/server";
import { z } from "zod";

export const diagnoseInput = z.object({
  imageBase64: z.string().min(100),
  mediaType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  plantPart: z.enum(["leaf", "stem", "tuber"]).optional(),
});

export type DiagnoseResult = {
  isPotato: boolean;
  plantPart: string;
  condition: string;
  swahiliName: string;
  status: "healthy" | "disease" | "pest" | "deficiency" | "unclear";
  confidence: "high" | "medium" | "low";
  severity: "none" | "mild" | "moderate" | "severe";
  summary: string;
  signs: string[];
  treatment: string[];
  prevention: string[];
  seeExpert: boolean;
};

const SYSTEM = `You are an agronomist assistant for smallholder potato farmers in Kenya.
You receive one photo of a potato plant (leaf, stem or tuber). Decide what it shows.

Rules:
- If the photo is not a potato plant or is too blurry or dark to judge, set isPotato=false or status="unclear" and say what a better photo looks like.
- Be honest about uncertainty. Use confidence "low" when several conditions look alike. Never invent certainty.
- Consider: late blight, early blight, bacterial wilt, potato leafroll virus, common scab, blackleg, aphid or pest damage, nutrient deficiency, or healthy.
- Write in plain, simple English a farmer can act on. Treatment must be practical for small farms in Kenya (name active ingredients, not brands; say to follow label rates and check with the local agrovet).
- Set seeExpert=true when the problem is severe, could be bacterial wilt or a virus, or you are not confident.

Reply with ONLY a JSON object, no markdown, in exactly this shape:
{"isPotato":boolean,"plantPart":string,"condition":string,"swahiliName":string,"status":"healthy"|"disease"|"pest"|"deficiency"|"unclear","confidence":"high"|"medium"|"low","severity":"none"|"mild"|"moderate"|"severe","summary":string,"signs":string[],"treatment":string[],"prevention":string[],"seeExpert":boolean}
signs: what you can see in the photo (2-4 items). treatment: ordered steps (3-5 items, empty if healthy). prevention: 2-3 items.`;

async function callGemini(model: string, apiKey: string, input: z.infer<typeof diagnoseInput>, fast: boolean) {
  return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    signal: AbortSignal.timeout(90_000),
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [
        {
          role: "user",
          parts: [
            { inline_data: { mime_type: input.mediaType, data: input.imageBase64 } },
            { text: `The farmer says this is a potato ${input.plantPart ?? "plant"}. Diagnose it.` },
          ],
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        maxOutputTokens: 4096,
        temperature: 0.3,
        // Ask the model to think less so answers come back faster.
        ...(fast ? { thinkingConfig: { thinkingLevel: "low" } } : {}),
      },
    }),
  });
}

export async function diagnoseImage(input: z.infer<typeof diagnoseInput>): Promise<DiagnoseResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "GEMINI_API_KEY is not set on the server." });
  }
  const model = process.env.GEMINI_MODEL ?? "gemini-3.8-flash";
  const started = Date.now();
  console.log(`[diagnose] sending photo (${Math.round(input.imageBase64.length / 1024)} KB base64) to ${model}`);

  let res: Response;
  try {
    res = await callGemini(model, apiKey, input, true);
    // If this model rejects the "think less" setting, retry once without it.
    if (res.status === 400) {
      console.warn("[diagnose] 400 with thinkingConfig, retrying without it");
      res = await callGemini(model, apiKey, input, false);
    }
  } catch (err) {
    const timedOut = err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError");
    console.error("[diagnose] request to Gemini failed:", err);
    throw new TRPCError({
      code: "GATEWAY_TIMEOUT",
      message: timedOut
        ? "The AI took too long to answer. Try again, or use a smaller photo."
        : "Could not reach the AI service. Check your internet connection and any firewall or VPN.",
    });
  }
  console.log(`[diagnose] Gemini answered with status ${res.status} in ${Date.now() - started} ms`);

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("[diagnose] Gemini API error", res.status, detail);
    if (res.status === 429) {
      throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Free scan limit reached for now. Please wait a minute and try again." });
    }
    if (res.status === 404) {
      throw new TRPCError({ code: "BAD_GATEWAY", message: `The AI model "${model}" was not found. Set GEMINI_MODEL in .env to a current model from AI Studio.` });
    }
    throw new TRPCError({ code: "BAD_GATEWAY", message: `AI service returned ${res.status}. Check the API key and model name.` });
  }

  const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[] };
  const text = (data.candidates?.[0]?.content?.parts ?? []).filter((p) => !p.thought).map((p) => p.text ?? "").join("");
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "The AI reply could not be read. Please try again." });

  try {
    return JSON.parse(match[0]) as DiagnoseResult;
  } catch {
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "The AI reply could not be read. Please try again." });
  }
}