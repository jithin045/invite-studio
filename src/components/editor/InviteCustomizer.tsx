"use client";

import { useState } from "react";
import { RotateCcw, Sparkles, Upload } from "lucide-react";
import EventsEditor from "@/components/editor/EventsEditor";
import GalleryEditor from "@/components/editor/GalleryEditor";
import PublishModal from "@/components/editor/PublishModal";
import WordingsTab from "@/components/editor/WordingsTab";
import InviteRenderer from "@/components/templates/InviteRenderer";
import { DEMO_INVITE } from "@/data/demoInvite";
import { useInviteDraft } from "@/hooks/useInviteDraft";
import { compressImageToDataUrl } from "@/lib/compressImage";

type EditorTab = "details" | "wordings";

export default function InviteCustomizer() {
  const {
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
  } = useInviteDraft();

  const [activeTab, setActiveTab] = useState<EditorTab>("details");
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [isUploadingCover, setIsUploadingCover] = useState(false);

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingCover(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      updateCoverImage(dataUrl);
    } catch {
      alert("Could not process that image. Please try another photo.");
    } finally {
      setIsUploadingCover(false);
      e.target.value = "";
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#C59B43]/35 bg-white px-3 py-2 text-sm text-[#2C241E] placeholder:text-neutral-400 focus:border-[#1F4E3D] focus:outline-none";
  const labelClass = "block text-xs font-medium text-[#5C4E42] mb-1";

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#2C241E]">
      {/* Top Studio Bar */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[#C59B43]/30 bg-white/90 px-5 py-3 backdrop-blur">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#C59B43]" />
          <span className="font-serif text-lg font-semibold text-[#1F4E3D]">
            Invite Studio
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetDraft}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#C59B43]/40 px-3 py-1.5 text-xs font-medium text-[#5C4E42] hover:bg-[#FAF7F0]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>
          <button
            type="button"
            onClick={() => setShowPublishModal(true)}
            className="rounded-lg bg-[#1F4E3D] px-4 py-1.5 text-xs font-semibold text-[#FAF7F0] hover:brightness-110"
          >
            Save & Publish
          </button>
        </div>
      </header>

      {/* Main Split Layout */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 p-5 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Template Switcher */}
          <section className="rounded-2xl border border-[#C59B43]/30 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-[#1F4E3D] mb-3">
              1. Choose Template
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  ["royal-scroll", "Royal Kasavu Scroll", "Classic vertical scroll"],
                  ["cinematic-reel", "Kalyanam Story Film", "Auto-playing story reel"],
                ] as const
              ).map(([id, title, desc]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTemplateId(id)}
                  className={`rounded-xl border p-3 text-left transition ${
                    templateId === id
                      ? "border-[#1F4E3D] bg-[#1F4E3D]/5 ring-1 ring-[#1F4E3D]"
                      : "border-[#C59B43]/30 hover:bg-[#FAF7F0]"
                  }`}
                >
                  <div className="text-sm font-semibold text-[#2C241E]">
                    {title}
                  </div>
                  <div className="text-xs text-[#6B5D50]">{desc}</div>
                </button>
              ))}
            </div>
          </section>

          {/* Two-Tier Tabs */}
          <div className="flex rounded-xl bg-[#EFE8D8] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("details")}
              className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
                activeTab === "details"
                  ? "bg-white text-[#1F4E3D] shadow-sm"
                  : "text-[#5C4E42]"
              }`}
            >
              Wedding Details
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("wordings")}
              className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
                activeTab === "wordings"
                  ? "bg-white text-[#1F4E3D] shadow-sm"
                  : "text-[#5C4E42]"
              }`}
            >
              Customize Wordings (Optional)
            </button>
          </div>

          {activeTab === "details" ? (
            <div className="space-y-5">
              {/* Couple Names */}
              <section className="rounded-2xl border border-[#C59B43]/30 bg-white p-4 space-y-4 shadow-sm">
                <h3 className="text-sm font-semibold text-[#1F4E3D]">
                  Couple Names
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(
                    [
                      ["groomName", "Groom Name"],
                      ["brideName", "Bride Name"],
                    ] as const
                  ).map(([field, label]) => (
                    <div key={field} className="contents">
                      <div>
                        <label className={labelClass}>{label} (English)</label>
                        <input
                          className={inputClass}
                          placeholder={DEMO_INVITE.couple[field].en}
                          value={draft.couple?.[field]?.en ?? ""}
                          onChange={(e) =>
                            updateCouple(field, "en", e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <label className={labelClass}>{label} (മലയാളം)</label>
                        <input
                          className={`${inputClass} lang-ml`}
                          placeholder={DEMO_INVITE.couple[field].ml}
                          value={draft.couple?.[field]?.ml ?? ""}
                          onChange={(e) =>
                            updateCouple(field, "ml", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Date, Photo & WhatsApp */}
              <section className="rounded-2xl border border-[#C59B43]/30 bg-white p-4 space-y-4 shadow-sm">
                <h3 className="text-sm font-semibold text-[#1F4E3D]">
                  Date, Photo & WhatsApp
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Countdown Date & Time</label>
                    <input
                      type="datetime-local"
                      className={inputClass}
                      value={(draft.weddingDateISO ?? "").slice(0, 16)}
                      onChange={(e) =>
                        updateField(
                          "weddingDateISO",
                          e.target.value ? `${e.target.value}:00+05:30` : ""
                        )
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      WhatsApp Number (with country code)
                    </label>
                    <input
                      className={inputClass}
                      placeholder={DEMO_INVITE.whatsappNumber}
                      value={draft.whatsappNumber ?? ""}
                      onChange={(e) =>
                        updateField("whatsappNumber", e.target.value)
                      }
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className={labelClass}>Cover Photo</label>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1F4E3D] px-3.5 py-2 text-xs font-semibold text-[#FAF7F0] hover:brightness-110">
                        <Upload className="h-3.5 w-3.5" />
                        {isUploadingCover
                          ? "Processing..."
                          : "Upload from Phone / PC"}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleCoverUpload}
                          className="hidden"
                        />
                      </label>
                      {draft.hero?.coverImage && (
                        <button
                          type="button"
                          onClick={() => updateCoverImage("")}
                          className="rounded-lg border border-[#C59B43]/40 px-3 py-2 text-xs font-medium text-[#5C4E42] hover:bg-[#FAF7F0]"
                        >
                          Use Default Photo
                        </button>
                      )}
                    </div>
                    <input
                      className={inputClass}
                      placeholder="Or paste an image URL (optional)"
                      value={
                        draft.hero?.coverImage?.startsWith("data:")
                          ? ""
                          : draft.hero?.coverImage ?? ""
                      }
                      onChange={(e) => updateCoverImage(e.target.value)}
                    />
                  </div>
                </div>
              </section>

              <GalleryEditor
                gallery={currentGallery}
                onChange={updateGallery}
              />

              <EventsEditor
                events={currentEvents}
                onChange={updateEvents}
                inputClass={inputClass}
              />
            </div>
          ) : (
            <WordingsTab
              draft={draft}
              onUpdateHero={updateHeroBilingual}
              onUpdateCouple={updateCouple}
              inputClass={inputClass}
              labelClass={labelClass}
            />
          )}
        </div>

        {/* Right: Sticky Live Mobile Preview */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-20 flex flex-col items-center">
            <span className="mb-2 text-xs font-medium uppercase tracking-wider text-[#8A6A28]">
              Live Mobile Preview
            </span>
            <div className="w-full max-w-[390px] h-[780px] overflow-y-auto rounded-[2.25rem] border-[8px] border-neutral-800 shadow-2xl bg-[#FAF7F0]">
              <InviteRenderer templateId={templateId} data={resolvedData} />
            </div>
          </div>
        </div>
      </div>

      {showPublishModal && (
        <PublishModal
          templateId={templateId}
          draft={draft}
          onClose={() => setShowPublishModal(false)}
        />
      )}
    </div>
  );
}