"use client";

import { useState } from "react";
import { Heart, Send } from "lucide-react";

export interface WishItem {
  id: string;
  name: string;
  relation: string | null;
  message: string;
  createdAt: string;
}

interface BlessingsWallProps {
  slug: string;
  initialWishes: WishItem[];
}

export default function BlessingsWall({
  slug,
  initialWishes,
}: BlessingsWallProps) {
  const [wishes, setWishes] = useState<WishItem[]>(initialWishes);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch(`/api/invites/${slug}/wishes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, relation, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not post your blessing.");
        return;
      }

      setWishes((prev) => [data.wish, ...prev]);
      setName("");
      setRelation("");
      setMessage("");
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#C59B43]/35 bg-white px-3.5 py-2.5 text-sm text-[#2C241E] placeholder:text-neutral-400 focus:border-[#1F4E3D] focus:outline-none";

  return (
    <section className="px-5 py-8 bg-[#FAF7F0] border-t border-[#C59B43]/30">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center space-y-1">
          <Heart className="w-5 h-5 mx-auto text-[#C59B43]" />
          <h2 className="font-serif text-2xl font-semibold text-[#1F4E3D]">
            Blessings Wall
          </h2>
          <p className="text-xs text-[#6B5D50] lang-ml">
            നവവധൂവരന്മാർക്ക് നിങ്ങളുടെ ആശംസകൾ നേരൂ
          </p>
        </div>

        {/* Post a Wish Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white border border-[#C59B43]/30 p-4 space-y-3 shadow-sm"
        >
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <input
              required
              maxLength={80}
              placeholder="Your Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
            <input
              maxLength={60}
              placeholder="Relation (e.g. Friend, Uncle)"
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
              className={inputClass}
            />
          </div>

          <textarea
            required
            rows={3}
            maxLength={400}
            placeholder="Write your wedding wishes in English or മലയാളം..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={inputClass}
          />

          {error && <p className="text-xs text-red-600">{error}</p>}
          {submitted && (
            <p className="text-xs text-[#1F4E3D] font-medium">
              Your blessing has been added!
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F4E3D] py-2.5 text-sm font-semibold text-[#FAF7F0] hover:brightness-110 disabled:opacity-60 transition"
          >
            <Send className="w-4 h-4" />
            {isSubmitting ? "Sending..." : "Post Blessing"}
          </button>
        </form>

        {/* Wishes Feed */}
        <div className="space-y-3">
          {wishes.length === 0 ? (
            <p className="text-center text-xs text-[#6B5D50] py-4">
              Be the first to leave a blessing for the couple.
            </p>
          ) : (
            wishes.map((wish) => (
              <article
                key={wish.id}
                className="rounded-2xl bg-white border border-[#C59B43]/25 p-4 shadow-sm space-y-1.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#1F4E3D]">
                    {wish.name}
                  </h3>
                  {wish.relation && (
                    <span className="text-[11px] text-[#8A6A28] bg-[#FAF7F0] border border-[#C59B43]/30 rounded-full px-2 py-0.5">
                      {wish.relation}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#4A3E35] leading-relaxed whitespace-pre-line">
                  {wish.message}
                </p>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}