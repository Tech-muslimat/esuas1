"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { LifeBuoy, PlayCircle, RotateCcw, ShieldCheck, Video } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import {
  getCompanionVideo,
  getDefaultStaticChildVideo,
  STATIC_CHILD_VIDEOS,
} from "@/lib/companion-videos";
import {
  createIndexedDBChildVideoBackend,
  getVisibleChildLumiVideos,
  getYouTubeEmbedUrl,
} from "@/lib/child-videos-db";
import { AiTutorWorkspace } from "@/components/interactive/AiTutorWorkspace";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function ChildLumiVideosView() {
  const { adminChildVideos, childPath, locale, profile } = useSafeSteps();
  const defaultStatic = useMemo(() => getDefaultStaticChildVideo(locale), [locale]);

  const publishedVideos = useMemo(
    () => getVisibleChildLumiVideos(adminChildVideos, childPath),
    [adminChildVideos, childPath]
  );

  const [blobUrls, setBlobUrls] = useState<Record<string, string>>({});
  const [selectedVideoId, setSelectedVideoId] = useState<string>(defaultStatic.id);

  useEffect(() => {
    setSelectedVideoId((prev) => (prev.startsWith("static-child-") ? defaultStatic.id : prev));
  }, [defaultStatic.id]);

  useEffect(() => {
    let active = true;
    const createdUrls: string[] = [];

    const uploadedItems = publishedVideos.filter((v) => v.hasUploadedFile);
    if (uploadedItems.length === 0) {
      setBlobUrls({});
      return;
    }

    const backend = createIndexedDBChildVideoBackend();
    void Promise.all(
      uploadedItems.map(async (item) => {
        try {
          const blob = await backend.getVideoBlob(item.id);
          if (!blob) return null;
          const url = URL.createObjectURL(blob);
          createdUrls.push(url);
          return [item.id, url] as const;
        } catch {
          return null;
        }
      })
    ).then((entries) => {
      if (!active) {
        createdUrls.forEach((u) => URL.revokeObjectURL(u));
        return;
      }
      const nextMap: Record<string, string> = {};
      for (const entry of entries) {
        if (entry) nextMap[entry[0]] = entry[1];
      }
      setBlobUrls(nextMap);
    });

    return () => {
      active = false;
      createdUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [publishedVideos]);

  const activeAdminVideo =
    publishedVideos.find((v) => v.id === selectedVideoId) ?? null;
  const activeStaticVideo =
    STATIC_CHILD_VIDEOS.find((v) => v.id === selectedVideoId) ?? defaultStatic;

  const activeVideoUrl = activeAdminVideo
    ? activeAdminVideo.hasUploadedFile
      ? blobUrls[activeAdminVideo.id] ?? ""
      : activeAdminVideo.videoUrl
    : activeStaticVideo.src;

  const youtubeEmbed = activeAdminVideo ? getYouTubeEmbedUrl(activeVideoUrl) : null;

  return (
    <div className="max-w-5xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight flex items-center gap-2">
            <Video className="h-6 w-6 text-primary" />
            <span>{profile.mascotName} Safety Videos</span>
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Watch safe learning videos for Little Learners. AI chat is turned off here to
            keep children safe.
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/help-support">
            <LifeBuoy className="h-4 w-4" /> Safe Helpers
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <Card className="lg:col-span-7 overflow-hidden border-border">
          {youtubeEmbed ? (
            <iframe
              src={youtubeEmbed}
              title={activeAdminVideo?.title ?? activeStaticVideo.label}
              className="block w-full aspect-video border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : activeVideoUrl ? (
            <video
              key={activeVideoUrl}
              src={activeVideoUrl}
              controls
              playsInline
              preload="metadata"
              aria-label={activeAdminVideo?.title ?? activeStaticVideo.label}
              className={`block w-full ${
                activeAdminVideo ? "aspect-video" : activeStaticVideo.aspectClass
              } bg-black object-cover`}
            />
          ) : (
            <div className="aspect-video flex items-center justify-center bg-muted text-xs text-muted-foreground p-6">
              Loading video...
            </div>
          )}
          <CardContent className="p-4 sm:p-5 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">
                {activeAdminVideo ? activeAdminVideo.language : activeStaticVideo.languageLabel}
              </Badge>
              {activeAdminVideo ? (
                <Badge variant="outline">
                  {activeAdminVideo.targetPath === "all"
                    ? "All Children"
                    : activeAdminVideo.targetPath === "girls"
                      ? "Girls' Path"
                      : "Boys' Path"}
                </Badge>
              ) : (
                <Badge variant="outline">Built-in Static Video</Badge>
              )}
            </div>
            <h3 className="font-display text-lg font-bold">
              {activeAdminVideo ? activeAdminVideo.title : activeStaticVideo.label}
            </h3>
            <p className="text-sm text-muted-foreground">
              {activeAdminVideo ? activeAdminVideo.description : activeStaticVideo.description}
            </p>
          </CardContent>
        </Card>

        <div className="lg:col-span-5 space-y-3">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4 flex items-start gap-2.5 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <span>
                Only curated safety videos and administrator-published child videos are shown here.
                If you need help, ask a trusted grown-up or visit{" "}
                <Link href="/help-support" className="font-semibold text-primary underline">
                  Safe Helpers
                </Link>
                .
              </span>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Video Playlist ({STATIC_CHILD_VIDEOS.length + publishedVideos.length})
              </p>

              {STATIC_CHILD_VIDEOS.map((video) => {
                const selected = !activeAdminVideo && activeStaticVideo.id === video.id;
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setSelectedVideoId(video.id)}
                    className={`w-full flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                      selected
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card hover:border-primary/40"
                    }`}
                  >
                    <PlayCircle className="h-5 w-5 text-primary shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold truncate">{video.label}</p>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {video.languageLabel} · Built-in safety video
                      </p>
                    </div>
                  </button>
                );
              })}

              {publishedVideos.map((video) => {
                const selected = activeAdminVideo?.id === video.id;
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setSelectedVideoId(video.id)}
                    className={`w-full flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                      selected
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card hover:border-primary/40"
                    }`}
                  >
                    <PlayCircle className="h-5 w-5 text-secondary shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold truncate">{video.title}</p>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {video.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function AiTutorContent() {
  const searchParams = useSearchParams();
  const lessonParam = searchParams.get("lesson") ?? undefined;
  const tTutor = useTranslations("aiTutor");
  const tCommon = useTranslations("common");
  const { profile, ageGroup, locale, resetTutorChat } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];

  if (ageGroup === "child") {
    return <ChildLumiVideosView />;
  }

  const companionVideo = getCompanionVideo(ageGroup, locale);

  return (
    <div className="max-w-5xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {tTutor("title")}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {profile.mascotName} • {cfg.label} ({cfg.ageRange}) — {tTutor("subtitle")}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={resetTutorChat}>
          <RotateCcw className="h-4 w-4" /> {tCommon("reset")}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <Card className="lg:col-span-4 overflow-hidden border-border p-0">
          <video
            key={companionVideo.src}
            src={companionVideo.src}
            controls
            playsInline
            preload="metadata"
            aria-label={companionVideo.label}
            className={`block w-full ${companionVideo.aspectClass} object-cover`}
          />
        </Card>

        <Card className="lg:col-span-8">
          <CardContent className="p-5 sm:p-6">
            <AiTutorWorkspace initialLessonTitle={lessonParam} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function AiTutorPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-muted-foreground">Loading...</div>}>
      <AiTutorContent />
    </Suspense>
  );
}
