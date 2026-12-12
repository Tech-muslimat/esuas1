import { NextRequest, NextResponse } from "next/server";
import { getHasabConfig, synthesizeWithHasab } from "@/lib/hasab";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { SupportedLanguage } from "@/types/dashboard";

interface TtsRequestBody {
  text?: string;
  language?: SupportedLanguage;
  speakerName?: string;
  explicitConsent?: boolean;
}

function isValidLanguage(lang: unknown): lang is SupportedLanguage {
  return typeof lang === "string" && SUPPORTED_LANGUAGES.includes(lang as SupportedLanguage);
}

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TtsRequestBody;
    if (body.explicitConsent !== true) {
      return NextResponse.json(
        {
          error: "Explicit external AI consent is required before sending text to external speech synthesis.",
          fallback: true,
        },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    const text = body.text?.trim() ?? "";
    const language: SupportedLanguage = isValidLanguage(body.language)
      ? body.language
      : "English";

    if (!text) {
      return NextResponse.json(
        { error: "Text is required." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const { configured } = getHasabConfig();
    if (!configured) {
      return NextResponse.json(
        { error: "External speech service is not configured.", fallback: true },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const { audioBuffer, contentType } = await synthesizeWithHasab(
      text,
      language,
      body.speakerName
    );

    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      {
        error: "External speech synthesis unavailable.",
        fallback: true,
      },
      { status: 502, headers: NO_STORE_HEADERS }
    );
  }
}
