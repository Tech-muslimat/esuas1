import { LessonItem, LocaleCode } from "@/types/dashboard";

export interface LessonTranslationOverlay {
  title?: string;
  moduleTitle?: string;
  moduleTag?: string;
  settingTag?: string;
  shortDescription?: string;
  rememberTakeaway?: string;
  safeActionSteps?: string[];
  verificationNote?: string;
  transcript?: string;
  learningObjectives?: string[];
  slides?: {
    title?: string;
    body?: string;
    keyTakeaway?: string;
    simpleBody?: string;
  }[];
  activity?: {
    title?: string;
    prompt?: string;
    choices?: { label?: string; feedback?: string }[];
    reflectionPrompt?: string;
  };
  safeActionCard?: {
    title?: string;
    steps?: string[];
    helpGuidance?: string;
  };
  quiz?: {
    question?: string;
    options?: string[];
    explanation?: string;
  }[];
}

export type LocaleLessonDictionary = Record<string, LessonTranslationOverlay>;

export interface LocalizedTeenContextBox {
  heading: string;
  facts: string[];
  reviewBadge: string;
}

export interface TranslatedLessonSeed {
  moduleTitle: string;
  moduleTag: string;
  title: string;
  shortDescription: string;
  storyTitle: string;
  storyBody: string;
  learnTitle: string;
  keyTakeaway: string;
  actionSteps: [string, string];
  activityTitle: string;
  question: string;
  options: [string, string, string];
  correctIndex: number;
  correctPrefix: string;
  incorrectPrefix: string;
  explanation: string;
  actionLabel?: string;
}

export function buildTranslatedOverlay(
  seed: TranslatedLessonSeed
): LessonTranslationOverlay {
  const actionPrefix = seed.actionLabel ?? "";
  const learnBody = actionPrefix
    ? `${seed.keyTakeaway} ${actionPrefix} ${seed.actionSteps[0]} ${seed.actionSteps[1]}`
    : `${seed.keyTakeaway} ${seed.actionSteps[0]} ${seed.actionSteps[1]}`;

  return {
    moduleTitle: seed.moduleTitle,
    moduleTag: seed.moduleTag,
    title: seed.title,
    shortDescription: seed.shortDescription,
    rememberTakeaway: seed.keyTakeaway,
    safeActionSteps: seed.actionSteps,
    learningObjectives: [seed.shortDescription, seed.keyTakeaway],
    slides: [
      {
        title: seed.storyTitle,
        body: seed.storyBody,
        simpleBody: seed.shortDescription,
        keyTakeaway: seed.keyTakeaway,
      },
      {
        title: seed.learnTitle,
        body: learnBody,
        simpleBody: seed.keyTakeaway,
        keyTakeaway: seed.keyTakeaway,
      },
    ],
    activity: {
      title: seed.activityTitle,
      prompt: seed.question,
      choices: seed.options.map((opt, idx) => ({
        label: opt,
        feedback:
          idx === seed.correctIndex
            ? `${seed.correctPrefix} ${seed.explanation}`
            : `${seed.incorrectPrefix} ${seed.explanation}`,
      })),
    },
    quiz: [
      {
        question: seed.question,
        options: seed.options,
        explanation: seed.explanation,
      },
    ],
    transcript: `${seed.storyTitle}. ${seed.storyBody} ${seed.keyTakeaway}`,
  };
}

export function applyLessonOverlay(
  lesson: LessonItem,
  overlay: LessonTranslationOverlay | undefined
): LessonItem {
  if (!overlay) return lesson;

  return {
    ...lesson,
    title: overlay.title ?? lesson.title,
    moduleTitle: overlay.moduleTitle ?? lesson.moduleTitle,
    moduleTag: overlay.moduleTag ?? lesson.moduleTag,
    settingTag: overlay.settingTag ?? lesson.settingTag,
    shortDescription: overlay.shortDescription ?? lesson.shortDescription,
    rememberTakeaway: overlay.rememberTakeaway ?? lesson.rememberTakeaway,
    safeActionSteps: overlay.safeActionSteps ?? lesson.safeActionSteps,
    verificationNote: overlay.verificationNote ?? lesson.verificationNote,
    transcript: overlay.transcript ?? lesson.transcript,
    learningObjectives: overlay.learningObjectives ?? lesson.learningObjectives,
    slides: overlay.slides
      ? lesson.slides.map((s, idx) => {
          const ov = overlay.slides?.[idx];
          if (!ov) return s;
          return {
            title: ov.title ?? s.title,
            body: ov.body ?? s.body,
            keyTakeaway: ov.keyTakeaway ?? s.keyTakeaway,
            simpleBody: ov.simpleBody ?? s.simpleBody,
          };
        })
      : lesson.slides,
    activity: overlay.activity
      ? {
          ...lesson.activity,
          title: overlay.activity.title ?? lesson.activity.title,
          prompt: overlay.activity.prompt ?? lesson.activity.prompt,
          reflectionPrompt:
            overlay.activity.reflectionPrompt ?? lesson.activity.reflectionPrompt,
          choices:
            lesson.activity.choices && overlay.activity.choices
              ? lesson.activity.choices.map((c, idx) => {
                  const ovc = overlay.activity?.choices?.[idx];
                  return ovc
                    ? {
                        label: ovc.label ?? c.label,
                        feedback: ovc.feedback ?? c.feedback,
                      }
                    : c;
                })
              : lesson.activity.choices,
        }
      : lesson.activity,
    safeActionCard: lesson.safeActionCard
      ? overlay.safeActionCard
        ? {
            title: overlay.safeActionCard.title ?? lesson.safeActionCard.title,
            steps: overlay.safeActionCard.steps ?? lesson.safeActionCard.steps,
            helpGuidance:
              overlay.safeActionCard.helpGuidance ??
              lesson.safeActionCard.helpGuidance,
          }
        : lesson.safeActionCard
      : undefined,
    quiz: overlay.quiz
      ? lesson.quiz.map((q, idx) => {
          const ovq = overlay.quiz?.[idx];
          if (!ovq) return q;
          return {
            ...q,
            question: ovq.question ?? q.question,
            options:
              ovq.options && ovq.options.length === q.options.length
                ? ovq.options
                : q.options,
            explanation: ovq.explanation ?? q.explanation,
          };
        })
      : lesson.quiz,
  };
}

export function resolveLessonsWithDictionary(
  lessons: LessonItem[],
  locale: LocaleCode,
  dictionaries: Partial<Record<LocaleCode, LocaleLessonDictionary>>
): LessonItem[] {
  if (locale === "en") return lessons;
  const dict = dictionaries[locale];
  if (!dict) return lessons;
  return lessons.map((lesson) => applyLessonOverlay(lesson, dict[lesson.id]));
}
