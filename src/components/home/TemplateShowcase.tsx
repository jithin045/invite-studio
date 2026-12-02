"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import InviteRenderer from "@/components/templates/InviteRenderer";
import { resolveInviteData } from "@/lib/resolveInviteData";
import { TemplateId } from "@/types/invite";

const TEMPLATES: { id: TemplateId; name: string; tagline: string }[] = [
  {
    id: "royal-scroll",
    name: "Royal Kasavu Scroll",
    tagline: "Arched portrait, Muhurtham & Sadya card, countdown, and WhatsApp RSVP.",
  },
  {
    id: "cinematic-reel",
    name: "Kalyanam Story Film",
    tagline: "Auto-playing vertical story reel with tap navigation and bilingual toggle.",
  },
];

export default function TemplateShowcase() {
  const [selected, setSelected] = useState<TemplateId>("royal-scroll");
  const demoData = resolveInviteData();

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#2C241E]">
      {/* Top Navbar */}
      <header className="border-b border-[#C59B43]/30 bg-white/85 backdrop-blur sticky top-0 z-30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#C59B43]" />
            <span className="font-serif text-xl font-semibold text-[#1F4E3D]">
              Invite Studio
            </span>
          </div>
          <Link
            href="/create"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1F4E3D] px-4 py-2 text-xs font-semibold text-[#FAF7F0] hover:brightness-110 transition"
          >
            Start Customizing
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero + Live Preview */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-12 lg:grid-cols-12">
        {/* Left: Copy & Template Selector */}
        <div className="space-y-6 lg:col-span-6">
          <span className="inline-block rounded-full border border-[#C59B43]/50 bg-white px-3 py-1 text-xs font-medium text-[#8A6A28]">
            English & മലയാളം • Kerala Wedding Invitations
          </span>

          <h1 className="font-serif text-4xl font-semibold leading-tight text-[#1F4E3D] sm:text-5xl">
            Craft a timeless bilingual wedding invite in minutes.
          </h1>

          <p className="text-sm leading-relaxed text-[#5C4E42] sm:text-base">
            Pick a Kerala-inspired template, customize names, Muhurtham, Sadya
            details, and venues in English and Malayalam, and share a live link
            with WhatsApp RSVP and a Blessings Wall.
          </p>

          {/* Template Picker Cards */}
          <div className="space-y-3 pt-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6A28]">
              Preview Templates
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelected(tpl.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    selected === tpl.id
                      ? "border-[#1F4E3D] bg-white shadow-sm ring-1 ring-[#1F4E3D]"
                      : "border-[#C59B43]/30 bg-white/60 hover:bg-white"
                  }`}
                >
                  <div className="text-sm font-semibold text-[#1F4E3D]">
                    {tpl.name}
                  </div>
                  <p className="mt-1 text-xs text-[#6B5D50] leading-relaxed">
                    {tpl.tagline}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1F4E3D] px-6 py-3 text-sm font-semibold text-[#FAF7F0] shadow-sm hover:brightness-110 transition"
            >
              Customize This Template
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Right: Interactive Mobile Frame */}
        <div className="flex flex-col items-center lg:col-span-6">
          <div className="w-full max-w-[390px] h-[760px] overflow-y-auto rounded-[2.25rem] border-[8px] border-neutral-800 shadow-2xl bg-[#FAF7F0]">
            <InviteRenderer templateId={selected} data={demoData} />
          </div>
        </div>
      </main>
    </div>
  );
}