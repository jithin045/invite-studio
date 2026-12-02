"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, X } from "lucide-react";
import { DeepPartial, InviteContent, TemplateId } from "@/types/invite";

interface PublishModalProps {
  templateId: TemplateId;
  draft: DeepPartial<InviteContent>;
  onClose: () => void;
}

export default function PublishModal({
  templateId,
  draft,
  onClose,
}: PublishModalProps) {
  const [slugInput, setSlugInput] = useState("arjun-weds-meera");
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishError, setPublishError] = useState("");
  const [publishedResult, setPublishedResult] = useState<{
    slug: string;
    editToken: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<"link" | "token" | null>(null);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPublishing(true);
    setPublishError("");

    try {
      const res = await fetch("/api/invites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: slugInput, templateId, content: draft }),
      });

      const data = await res.json();
      if (!res.ok) {
        setPublishError(data.error || "Failed to publish invite.");
        return;
      }

      setPublishedResult({
        slug: data.invite.slug,
        editToken: data.editToken,
      });
    } catch {
      setPublishError("Network error. Please try again.");
    } finally {
      setIsPublishing(false);
    }
  };

  const copyText = (text: string, key: "link" | "token") => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-[#FAF7F0] border border-[#C59B43]/40 p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-[#1F4E3D]">
            {publishedResult ? "Invite Published!" : "Publish Your Invite"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-[#5C4E42] hover:bg-black/5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!publishedResult ? (
          <form onSubmit={handlePublish} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#5C4E42] mb-1">
                Choose your invite URL
              </label>
              <div className="flex items-center rounded-lg border border-[#C59B43]/40 bg-white overflow-hidden">
                <span className="bg-[#EFE8D8] px-3 py-2 text-xs text-[#6B5D50]">
                  /i/
                </span>
                <input
                  required
                  minLength={3}
                  value={slugInput}
                  onChange={(e) => setSlugInput(e.target.value)}
                  placeholder="arjun-weds-meera"
                  className="w-full px-3 py-2 text-sm focus:outline-none"
                />
              </div>
            </div>

            {publishError && (
              <p className="text-xs text-red-600">{publishError}</p>
            )}

            <button
              type="submit"
              disabled={isPublishing}
              className="w-full rounded-xl bg-[#1F4E3D] py-2.5 text-sm font-semibold text-[#FAF7F0] hover:brightness-110 disabled:opacity-60"
            >
              {isPublishing ? "Publishing..." : "Publish Live Link"}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl bg-white border border-[#C59B43]/30 p-3 space-y-2">
              <div className="text-xs font-medium text-[#6B5D50]">
                Shareable Guest Link
              </div>
              <div className="flex items-center justify-between gap-2">
                <code className="truncate text-xs font-semibold text-[#1F4E3D]">
                  {`${window.location.origin}/i/${publishedResult.slug}`}
                </code>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      `${window.location.origin}/i/${publishedResult.slug}`,
                      "link"
                    )
                  }
                  className="shrink-0 rounded-lg border border-[#C59B43]/40 p-1.5 text-[#1F4E3D]"
                >
                  {copiedKey === "link" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-1.5">
              <div className="text-xs font-semibold text-amber-900">
                Save your private Edit Key (shown once)
              </div>
              <div className="flex items-center justify-between gap-2">
                <code className="truncate text-xs text-amber-800">
                  {publishedResult.editToken}
                </code>
                <button
                  type="button"
                  onClick={() => copyText(publishedResult.editToken, "token")}
                  className="shrink-0 rounded-lg border border-amber-300 p-1.5 text-amber-900"
                >
                  {copiedKey === "token" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <a
              href={`/i/${publishedResult.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#C59B43] py-2.5 text-sm font-semibold text-[#2C241E]"
            >
              Open Live Invite
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}