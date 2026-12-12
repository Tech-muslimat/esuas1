import { NextRequest, NextResponse } from "next/server";
import { getHasabConfig, translateWithHasab } from "@/lib/hasab";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { SupportedLanguage } from "@/types/dashboard";

interface TranslateRequestBody {
  texts?: string[];
  sourceLanguage?: SupportedLanguage;
  targetLanguage?: SupportedLanguage;
  cacheStatic?: boolean;
}

function isValidLanguage(lang: unknown): lang is SupportedLanguage {
  return typeof lang === "string" && SUPPORTED_LANGUAGES.includes(lang as SupportedLanguage);
}

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TranslateRequestBody;
    const texts = Array.isArray(body.texts) ? body.texts : [];
    const sourceLanguage: SupportedLanguage = isValidLanguage(body.sourceLanguage)
      ? body.sourceLanguage
      : "English";
    const targetLanguage: SupportedLanguage = isValidLanguage(body.targetLanguage)
      ? body.targetLanguage
      : "English";

    if (texts.length === 0) {
      return NextResponse.json(
        { translations: [], translatedByHasab: false },
        { headers: NO_STORE_HEADERS }
      );
    }

    const { configured } = getHasabConfig();
    if (!configured || sourceLanguage === targetLanguage) {
      return NextResponse.json(
        {
          translations: texts,
          translatedByHasab: false,
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    const capped = texts.slice(0, 10);
    const allowCache = body.cacheStatic === true;
    const translations = await Promise.all(
      capped.map(async (item) => {
        if (!item?.trim()) return item ?? "";
        try {
          const res = await translateWithHasab(item, sourceLanguage, targetLanguage, {
            cacheResult: allowCache,
          });
          return res.translatedText;
        } catch {
          return item;
        }
      })
    );

    return NextResponse.json(
      {
        translations,
        translatedByHasab: true,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { error: "Translation service unavailable." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
