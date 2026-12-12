import { NextRequest, NextResponse } from "next/server";
import { containsSensitiveTutorDisclosure } from "@/lib/ai-tutor-privacy";
import { getHasabConfig, translateWithHasab } from "@/lib/hasab";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { SupportedLanguage } from "@/types/dashboard";

interface ChatRequestBody {
  query?: string;
  language?: SupportedLanguage;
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
    const body = (await req.json()) as ChatRequestBody;
    if (body.explicitConsent !== true) {
      return NextResponse.json(
        { error: "Explicit user consent is required for external AI processing." },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    const query = body.query?.trim() ?? "";
    const language: SupportedLanguage = isValidLanguage(body.language)
      ? body.language
      : "English";

    if (!query) {
      return NextResponse.json(
        { error: "Query is required." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Never forward PII or sensitive survivor disclosures to external AI providers
    const sensitiveWarning = containsSensitiveTutorDisclosure(query);
    if (sensitiveWarning) {
      return NextResponse.json(
        {
          blockedSensitive: true,
          warning: sensitiveWarning,
          translatedByHasab: false,
        },
        { status: 200, headers: NO_STORE_HEADERS }
      );
    }

    const { configured } = getHasabConfig();
    if (!configured || language === "English") {
      return NextResponse.json(
        {
          englishQuery: query,
          translatedByHasab: false,
        },
        { status: 200, headers: NO_STORE_HEADERS }
      );
    }

    // Translate only the single approved query without caching user input in server memory
    const translatedQuery = await translateWithHasab(query, language, "English", {
      cacheResult: false,
    });

    return NextResponse.json(
      {
        englishQuery: translatedQuery.translatedText,
        translatedByHasab: true,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      {
        error: "External language service unavailable.",
        translatedByHasab: false,
      },
      { status: 502, headers: NO_STORE_HEADERS }
    );
  }
}
