const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

export interface InterpretedPreference {
  genres: string[];
  type: "movie" | "tv" | "both";
  mood: string;
}

export async function interpretPreference(
  query: string,
  availableGenres: string[]
): Promise<InterpretedPreference> {
  const groqApiKey = process.env.GROQ_API_KEY;

  if (!groqApiKey) {
    console.warn("GROQ_API_KEY is not defined, falling back to keyword heuristics.");
    return fallbackInterpreted(query, availableGenres);
  }

  const systemPrompt = `You are a movie/TV recommendation assistant. A user will describe what they feel like watching in free text — mood, genre, similar titles, occasion, etc.

Respond with ONLY valid JSON, no markdown fences, no explanation, in exactly this shape:
{"genres": ["..."], "type": "movie" | "tv" | "both", "mood": "..."}

Rules:
- "genres" must be 1-3 items chosen ONLY from this exact list: ${availableGenres.join(", ")}
- "type" is "movie" only if they clearly want a movie, "tv" only if they clearly want a show/series, otherwise "both"
- "mood" is a short 3-6 word human-readable summary of what they're after`;

  try {
    const res = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${groqApiKey}`,
      },
      body: JSON.stringify({
        model: "qwen/qwen3.8-27b",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: query },
        ],
        temperature: 0.2,
        max_tokens: 300,
      }),
    });

    if (!res.ok) {
      console.warn("Groq request failed with status:", res.status);
      return fallbackInterpreted(query, availableGenres);
    }

    const data = await res.json();
    const rawContent: string = data.choices?.[0]?.message?.content ?? "{}";

    // Clean any markdown formatting or reasoning preamble
    const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        genres: Array.isArray(parsed.genres)
          ? parsed.genres.filter((g: string) => availableGenres.includes(g))
          : [],
        type: parsed.type === "movie" || parsed.type === "tv" ? parsed.type : "both",
        mood: typeof parsed.mood === "string" ? parsed.mood : query,
      };
    }

    return fallbackInterpreted(query, availableGenres);
  } catch (err) {
    console.error("AI interpretation failed, using fallback:", err);
    return fallbackInterpreted(query, availableGenres);
  }
}

function fallbackInterpreted(query: string, availableGenres: string[]): InterpretedPreference {
  const lower = query.toLowerCase();
  const matchedGenres = availableGenres.filter((g) => lower.includes(g.toLowerCase()));

  let type: "movie" | "tv" | "both" = "both";
  if (lower.includes("movie") || lower.includes("film")) type = "movie";
  else if (lower.includes("series") || lower.includes("show") || lower.includes("season")) type = "tv";

  return {
    genres: matchedGenres.slice(0, 3),
    type,
    mood: query.slice(0, 50),
  };
}
