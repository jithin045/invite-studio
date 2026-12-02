"use client";

import { InviteContent, Language, TemplateId } from "@/types/invite";
import RoyalScrollInvite from "./RoyalScrollInvite";
import CinematicReelInvite from "./CinematicReelInvite";

interface InviteRendererProps {
  templateId: TemplateId;
  data: InviteContent;
  initialLang?: Language;
}

export default function InviteRenderer({
  templateId,
  data,
  initialLang = "en",
}: InviteRendererProps) {
  switch (templateId) {
    case "cinematic-reel":
      return <CinematicReelInvite data={data} initialLang={initialLang} />;
    case "royal-scroll":
    default:
      return <RoyalScrollInvite data={data} initialLang={initialLang} />;
  }
}