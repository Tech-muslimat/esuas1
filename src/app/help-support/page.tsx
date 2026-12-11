"use client";

import React, { useMemo, useState } from "react";
import {
  EyeOff,
  Eye,
  CheckCircle2,
  Lock,
  Send,
  Phone,
  MapPin,
  Search,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { VoluntarySupportRequest } from "@/types/dashboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function formatDialDisplay(tel: string): string {
  if (!tel.startsWith("+251")) return tel;
  const digits = tel.slice(4);
  if (digits.length === 9) {
    return `+251 ${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`;
  }
  return tel;
}

export default function HelpSupportPage() {
  const { profile, adminSupportResources, submitVoluntarySupportRequest } = useSafeSteps();
  const tSupport = useTranslations("support");
  const tCommon = useTranslations("common");
  const [hidden, setHidden] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [topic, setTopic] = useState("Trusted support directory question");
  const [channel, setChannel] =
    useState<VoluntarySupportRequest["preferredChannel"]>("Discreet In-App Guide");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const allSupportResources = useMemo(() => {
    const publishedAdmin = adminSupportResources.filter((res) => res.status === "published");
    return [...publishedAdmin, ...profile.supportResources];
  }, [adminSupportResources, profile.supportResources]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    allSupportResources.forEach((res) => {
      if (res.category) set.add(res.category);
    });
    return ["All", ...Array.from(set)];
  }, [allSupportResources]);

  const filteredResources = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return allSupportResources.filter((res) => {
      if (selectedCategory !== "All" && res.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        res.name,
        res.role,
        res.category ?? "",
        res.location ?? "",
        res.description,
        res.contactLabel,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allSupportResources, searchTerm, selectedCategory]);

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    submitVoluntarySupportRequest(topic, channel, note);
    setNote("");
    setSaved(true);
  };

  return (
    <div className="max-w-4xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {tSupport("helpTitle")}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {tSupport("helpSubtitle")}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setHidden((p) => !p)}>
          {hidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          {hidden ? tCommon("open") : tCommon("close")}
        </Button>
      </div>

      {hidden ? (
        <Card>
          <CardContent className="p-8 text-center space-y-2">
            <Lock className="h-7 w-7 mx-auto text-muted-foreground" />
            <p className="font-semibold">Support details hidden for privacy.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {/* Search & Category Filters */}
          <Card>
            <CardContent className="p-4 space-y-3">
              <div className="relative">
                <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by service, city (Addis Ababa, Adama, Hawassa...), or hotline (911, 7711, 936)..."
                  className="pl-9"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <p className="text-[11px] text-muted-foreground">
                Showing {filteredResources.length} of {allSupportResources.length} support
                services
              </p>
            </CardContent>
          </Card>

          {filteredResources.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center text-sm text-muted-foreground">
                No matching support services found. Try clearing your search or choosing{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("All");
                  }}
                  className="text-primary underline"
                >
                  All
                </button>
                .
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredResources.map((res) => (
                <Card key={res.id} className="flex flex-col justify-between">
                  <CardHeader className="pb-2">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <CardTitle className="text-base leading-snug">{res.name}</CardTitle>
                      <Badge
                        variant={res.isVerificationNotice ? "amber" : "secondary"}
                        className="shrink-0"
                      >
                        {res.role}
                      </Badge>
                    </div>
                    {res.location && (
                      <div className="flex items-start gap-1.5 text-xs text-muted-foreground pt-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-primary" />
                        <span>{res.location}</span>
                      </div>
                    )}
                    <CardDescription className="pt-1.5 leading-relaxed">
                      {res.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2.5">
                    <div className="rounded-xl bg-muted/40 px-3.5 py-2.5 text-xs font-medium flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                      <span>{res.contactLabel}</span>
                    </div>
                    {res.phoneNumbers && res.phoneNumbers.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {res.phoneNumbers.map((num) => (
                          <a
                            key={num}
                            href={`tel:${num}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/5 px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary/10 transition-colors"
                          >
                            <Phone className="h-3 w-3" />
                            {formatDialDisplay(num)}
                          </a>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Voluntary Guidance Request (Demo)</CardTitle>
              <CardDescription>
                Save a private checklist note locally—optional and learner-initiated.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <form onSubmit={handleRequest} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="h-10 rounded-xl border border-input bg-background px-3 text-xs sm:text-sm"
                  >
                    <option>Trusted support directory question</option>
                    <option>Public hospital One-Stop Center guide</option>
                    <option>Rights &amp; legal literacy</option>
                  </select>
                  <select
                    value={channel}
                    onChange={(e) =>
                      setChannel(e.target.value as VoluntarySupportRequest["preferredChannel"])
                    }
                    className="h-10 rounded-xl border border-input bg-background px-3 text-xs sm:text-sm"
                  >
                    <option value="Discreet In-App Guide">Discreet In-App Guide</option>
                    <option value="Community Referral Desk (Demo)">
                      Community Referral Desk (Demo)
                    </option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <Input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional note..."
                  />
                  <Button type="submit" size="sm">
                    <Send className="h-3.5 w-3.5" /> Save
                  </Button>
                </div>
                {saved && (
                  <p className="text-xs text-teal-700 dark:text-teal-300">
                    Saved locally to your voluntary request list.
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
