import { NextRequest, NextResponse } from "next/server";
import { getHasabConfig, transcribeWithHasab } from "@/lib/hasab";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { SupportedLanguage } from "@/types/dashboard";

function isValidLanguage(lang: unknown): lang is SupportedLanguage {
  return typeof lang === "string" && SUPPORTED_LANGUAGES.includes(lang as SupportedLanguage);
}

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
};

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    if (formData.get("explicitConsent") !== "true") {
      return NextResponse.json(
        { error: "Explicit voice upload consent is required before sending audio." },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    const { configured } = getHasabConfig();
    if (!configured) {
      return NextResponse.json(
        { error: "External speech service is not configured." },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const audio = formData.get("audio");
    const rawLang = formData.get("language");
    const language: SupportedLanguage = isValidLanguage(rawLang) ? rawLang : "English";

    if (!(audio instanceof Blob) || audio.size === 0) {
      return NextResponse.json(
        { error: "Recorded audio clip is required." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Always strip any client-supplied filename to avoid leaking device metadata
    const transcript = await transcribeWithHasab(audio, "voice-query.wav", language);

    return NextResponse.json(
      {
        text: transcript,
        language,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { error: "Speech recognition could not be completed." },
      { status: 502, headers: NO_STORE_HEADERS }
    );
  }
}
