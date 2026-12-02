"use client";

import { useEffect, useMemo, useState } from "react";
import { DEMO_INVITE } from "@/data/demoInvite";
import { resolveInviteData } from "@/lib/resolveInviteData";
import {
  DeepPartial,
  InviteContent,
  InviteEvent,
  TemplateId,
} from "@/types/invite";

const STORAGE_KEY = "kalyanam_studio_draft_v1";

export function useInviteDraft() {
  const [templateId, setTemplateId] = useState<TemplateId>("royal-scroll");
  const [draft, setDraft] = useState<DeepPartial<InviteContent>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved draft once on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.templateId) setTemplateId(parsed.templateId);
        if (parsed.draft) setDraft(parsed.draft);
      }
    } catch {
      // Ignore malformed local storage
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Debounced auto-save (500ms) with quota guard
  useEffect(() => {
    if (!isLoaded) return;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ templateId, draft })
        );
      } catch {
        // Ignore QuotaExceededError if too many photos are stored locally
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [templateId, draft, isLoaded]);

  const resolvedData = useMemo(() => resolveInviteData(draft), [draft]);
  const currentEvents = draft.events ?? DEMO_INVITE.events;
  const currentGallery = draft.gallery ?? DEMO_INVITE.gallery ?? [];

  const updateCouple = (
    field: keyof InviteContent["couple"],
    lang: "en" | "ml",
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      couple: {
        ...prev.couple,
        [field]: { ...prev.couple?.[field], [lang]: value },
      },
    }));
  };

  const updateHeroBilingual = (
    field: "blessing" | "dateDisplay" | "muhurtham" | "sadyaNote",
    lang: "en" | "ml",
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        [field]: { ...prev.hero?.[field], [lang]: value },
      },
    }));
  };

  const updateCoverImage = (coverImage: string) => {
    setDraft((prev) => ({
      ...prev,
      hero: { ...prev.hero, coverImage },
    }));
  };

  const updateField = <K extends "weddingDateISO" | "whatsappNumber">(
    field: K,
    value: InviteContent[K]
  ) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const updateEvents = (events: InviteEvent[]) => {
    setDraft((prev) => ({ ...prev, events }));
  };

  const updateGallery = (gallery: string[]) => {
    setDraft((prev) => ({ ...prev, gallery }));
  };

  const resetDraft = () => {
    setDraft({});
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    templateId,
    setTemplateId,
    draft,
    resolvedData,
    currentEvents,
    currentGallery,
    updateCouple,
    updateHeroBilingual,
    updateCoverImage,
    updateField,
    updateEvents,
    updateGallery,
    resetDraft,
  };
}