"use client";

import { Suspense, use, useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  ExternalLink,
  KeyRound,
  Sparkles,
  Trash2,
} from "lucide-react";
import { TemplateId } from "@/types/invite";

interface ManagedWish {
  id: string;
  name: string;
  relation: string | null;
  message: string;
  isVisible: boolean;
  createdAt: string;
}

interface ManagedInvite {
  slug: string;
  templateId: TemplateId;
  wishes: ManagedWish[];
}

function ManageInviteContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [editToken, setEditToken] = useState("");
  const [invite, setInvite] = useState<ManagedInvite | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savingTemplate, setSavingTemplate] = useState(false);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/invites/${slug}`, {
        headers: { "x-edit-token": editToken.trim() },
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not unlock invite.");
        return;
      }
      setInvite(data.invite);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchTemplate = async (nextTemplate: TemplateId) => {
    if (!invite || invite.templateId === nextTemplate) return;
    setSavingTemplate(true);

    try {
      const res = await fetch(`/api/invites/${slug}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-edit-token": editToken.trim(),
        },
        body: JSON.stringify({ templateId: nextTemplate }),
      });

      if (res.ok) {
        setInvite((prev) =>
          prev ? { ...prev, templateId: nextTemplate } : prev
        );
      }
    } finally {
      setSavingTemplate(false);
    }
  };

  const handleToggleWish = async (wishId: string, nextVisible: boolean) => {
    const res = await fetch(`/api/invites/${slug}/wishes/${wishId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-edit-token": editToken.trim(),
      },
      body: JSON.stringify({ isVisible: nextVisible }),
    });

    if (res.ok) {
      setInvite((prev) =>
        prev
          ? {
              ...prev,
              wishes: prev.wishes.map((w) =>
                w.id === wishId ? { ...w, isVisible: nextVisible } : w
              ),
            }
          : prev
      );
    }
  };

  const handleDeleteWish = async (wishId: string) => {
    const res = await fetch(`/api/invites/${slug}/wishes/${wishId}`, {
      method: "DELETE",
      headers: { "x-edit-token": editToken.trim() },
    });

    if (res.ok) {
      setInvite((prev) =>
        prev
          ? { ...prev, wishes: prev.wishes.filter((w) => w.id !== wishId) }
          : prev
      );
    }
  };

  const copyInviteLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/i/${slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#2C241E]">
      <header className="border-b border-[#C59B43]/30 bg-white/90 px-5 py-3.5 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#C59B43]" />
            <span className="font-serif text-lg font-semibold text-[#1F4E3D]">
              Invite Studio
            </span>
          </Link>
          <Link
            href={`/i/${slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F4E3D] hover:underline"
          >
            View Live Invite
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-10">
        {!invite ? (
          <form
            onSubmit={handleUnlock}
            className="mx-auto max-w-md rounded-2xl border border-[#C59B43]/30 bg-white p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 text-[#1F4E3D]">
              <KeyRound className="h-5 w-5 text-[#C59B43]" />
              <h1 className="font-serif text-xl font-semibold">
                Manage /i/{slug}
              </h1>
            </div>
            <p className="text-xs text-[#6B5D50]">
              Enter the private Edit Key you received when publishing this
              invite.
            </p>
            <input
              required
              type="password"
              value={editToken}
              onChange={(e) => setEditToken(e.target.value)}
              placeholder="Paste your Edit Key"
              className="w-full rounded-xl border border-[#C59B43]/40 px-3.5 py-2.5 text-sm focus:border-[#1F4E3D] focus:outline-none"
            />
            {error && <p className="text-xs text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#1F4E3D] py-2.5 text-sm font-semibold text-[#FAF7F0] hover:brightness-110 disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Unlock Dashboard"}
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            {/* Quick Actions */}
            <section className="rounded-2xl border border-[#C59B43]/30 bg-white p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="font-serif text-2xl font-semibold text-[#1F4E3D]">
                  /i/{invite.slug}
                </h1>
                <p className="text-xs text-[#6B5D50]">
                  Switch templates or moderate guest blessings anytime.
                </p>
              </div>
              <button
                type="button"
                onClick={copyInviteLink}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#C59B43]/50 px-3.5 py-2 text-xs font-semibold text-[#1F4E3D] hover:bg-[#FAF7F0]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? "Copied Link" : "Copy Guest Link"}
              </button>
            </section>

            {/* Template Switcher */}
            <section className="rounded-2xl border border-[#C59B43]/30 bg-white p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#1F4E3D]">
                  Active Template
                </h2>
                {savingTemplate && (
                  <span className="text-xs text-[#8A6A28]">Saving...</span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    ["royal-scroll", "Royal Kasavu Scroll"],
                    ["cinematic-reel", "Kalyanam Story Film"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    disabled={savingTemplate}
                    onClick={() => handleSwitchTemplate(id)}
                    className={`rounded-xl border p-3 text-left text-sm font-semibold transition ${
                      invite.templateId === id
                        ? "border-[#1F4E3D] bg-[#1F4E3D]/5 text-[#1F4E3D] ring-1 ring-[#1F4E3D]"
                        : "border-[#C59B43]/30 text-[#5C4E42] hover:bg-[#FAF7F0]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </section>

            {/* Blessings Moderation */}
            <section className="rounded-2xl border border-[#C59B43]/30 bg-white p-5 shadow-sm space-y-4">
              <h2 className="text-sm font-semibold text-[#1F4E3D]">
                Blessings Wall ({invite.wishes.length})
              </h2>

              {invite.wishes.length === 0 ? (
                <p className="text-xs text-[#6B5D50]">
                  No wishes posted yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {invite.wishes.map((wish) => (
                    <div
                      key={wish.id}
                      className={`rounded-xl border p-4 flex items-start justify-between gap-4 ${
                        wish.isVisible
                          ? "border-[#C59B43]/25 bg-[#FAF7F0]/50"
                          : "border-neutral-200 bg-neutral-100 opacity-65"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#1F4E3D]">
                            {wish.name}
                          </span>
                          {wish.relation && (
                            <span className="text-[11px] text-[#8A6A28]">
                              ({wish.relation})
                            </span>
                          )}
                          {!wish.isVisible && (
                            <span className="rounded bg-neutral-300 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-700">
                              Hidden
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-[#4A3E35]">{wish.message}</p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          title={wish.isVisible ? "Hide wish" : "Show wish"}
                          onClick={() =>
                            handleToggleWish(wish.id, !wish.isVisible)
                          }
                          className="rounded-lg border border-[#C59B43]/40 p-1.5 text-[#5C4E42] hover:bg-white"
                        >
                          {wish.isVisible ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          title="Delete wish"
                          onClick={() => handleDeleteWish(wish.id)}
                          className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default function ManageInvitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF7F0]" />}>
      <ManageInviteContent params={params} />
    </Suspense>
  );
}