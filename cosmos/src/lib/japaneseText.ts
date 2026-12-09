import { translateJapanese } from "@/lib/translateJapanese";

export function hasJapanese(text: string): boolean {
  return /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(text);
}

export function isJapaneseText(text: string): boolean {
  const japanese = text.match(/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/gu)?.length ?? 0;
  const latin = text.match(/\p{Script=Latin}/gu)?.length ?? 0;
  return japanese > 0 && latin <= japanese * 2;
}

export async function getJapaneseText(value: string) {
  const text = value.trim();
  if (!text) return null;
  if (isJapaneseText(text)) return { text, language: "ja", translated: false } as const;

  try {
    const result = await translateJapanese(text);
    if (hasJapanese(result)) return { text: result, language: "ja", translated: true } as const;
  } catch {
    // Keep the source text readable if the model is temporarily unavailable.
  }
  return { text, language: "en", translated: false } as const;
}
