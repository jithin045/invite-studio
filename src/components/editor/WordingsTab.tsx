"use client";

import { DEMO_INVITE } from "@/data/demoInvite";
import { DeepPartial, InviteContent } from "@/types/invite";

interface WordingsTabProps {
  draft: DeepPartial<InviteContent>;
  onUpdateHero: (
    field: "blessing" | "dateDisplay" | "muhurtham" | "sadyaNote",
    lang: "en" | "ml",
    value: string
  ) => void;
  onUpdateCouple: (
    field: keyof InviteContent["couple"],
    lang: "en" | "ml",
    value: string
  ) => void;
  inputClass: string;
  labelClass: string;
}

export default function WordingsTab({
  draft,
  onUpdateHero,
  onUpdateCouple,
  inputClass,
  labelClass,
}: WordingsTabProps) {
  return (
    <section className="rounded-2xl border border-[#C59B43]/30 bg-white p-4 space-y-4 shadow-sm">
      <p className="text-xs text-[#6B5D50]">
        Leave any field blank to automatically keep our curated default English
        and Malayalam wording.
      </p>

      {(
        [
          ["blessing", "Opening Blessing"],
          ["dateDisplay", "Date Display Line"],
          ["muhurtham", "Muhurtham Note"],
          ["sadyaNote", "Sadya Note"],
        ] as const
      ).map(([field, label]) => (
        <div key={field} className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div>
            <label className={labelClass}>{label} (EN)</label>
            <input
              className={inputClass}
              placeholder={DEMO_INVITE.hero[field].en}
              value={draft.hero?.[field]?.en ?? ""}
              onChange={(e) => onUpdateHero(field, "en", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>{label} (മലയാളം)</label>
            <input
              className={`${inputClass} lang-ml`}
              placeholder={DEMO_INVITE.hero[field].ml}
              value={draft.hero?.[field]?.ml ?? ""}
              onChange={(e) => onUpdateHero(field, "ml", e.target.value)}
            />
          </div>
        </div>
      ))}

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-2 border-t border-[#C59B43]/20">
        {(
          [
            ["groomParents", "Groom's Parents"],
            ["brideParents", "Bride's Parents"],
          ] as const
        ).map(([field, label]) => (
          <div key={field} className="contents">
            <div>
              <label className={labelClass}>{label} (EN)</label>
              <input
                className={inputClass}
                placeholder={DEMO_INVITE.couple[field].en}
                value={draft.couple?.[field]?.en ?? ""}
                onChange={(e) => onUpdateCouple(field, "en", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>{label} (ML)</label>
              <input
                className={`${inputClass} lang-ml`}
                placeholder={DEMO_INVITE.couple[field].ml}
                value={draft.couple?.[field]?.ml ?? ""}
                onChange={(e) => onUpdateCouple(field, "ml", e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}