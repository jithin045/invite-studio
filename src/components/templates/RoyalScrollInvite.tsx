"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin, MessageCircle, Utensils } from "lucide-react";
import { InviteContent, Language } from "@/types/invite";

interface RoyalScrollInviteProps {
  data: InviteContent;
  initialLang?: Language;
}

function getTimeLeft(targetISO: string) {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, mins: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, mins };
}

export default function RoyalScrollInvite({
  data,
  initialLang = "en",
}: RoyalScrollInviteProps) {
  const [lang, setLang] = useState<Language>(initialLang);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0 });
  const isMl = lang === "ml";

  useEffect(() => {
    setCountdown(getTimeLeft(data.weddingDateISO));
    const timer = setInterval(() => {
      setCountdown(getTimeLeft(data.weddingDateISO));
    }, 60_000);
    return () => clearInterval(timer);
  }, [data.weddingDateISO]);

  const cleanPhone = data.whatsappNumber.replace(/\D/g, "");
  const rsvpText = encodeURIComponent(
    isMl
      ? `${data.couple.groomName.ml} & ${data.couple.brideName.ml} വിവാഹത്തിന് ഞങ്ങൾ സന്തോഷപൂർവ്വം പങ്കെടുക്കും!`
      : `We are delighted to attend the wedding of ${data.couple.groomName.en} & ${data.couple.brideName.en}!`
  );
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${rsvpText}`;

  return (
    <div
      className={`min-h-full bg-[#FAF7F0] text-[#2C241E] pb-10 ${
        isMl ? "lang-ml" : ""
      }`}
    >
      {/* Top Kasavu Accent Bar + Language Toggle */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#C59B43] via-[#E8CE82] to-[#C59B43]" />
      <div className="flex items-center justify-between px-5 pt-4">
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#8A6A28] font-semibold">
          {isMl ? "കല്യാണക്കത്ത്" : "Wedding Invitation"}
        </span>
        <button
          type="button"
          onClick={() => setLang(isMl ? "en" : "ml")}
          className="rounded-full border border-[#C59B43]/60 bg-white px-3 py-1 text-xs font-semibold text-[#1F4E3D] shadow-xs hover:bg-[#EFE8D8] transition"
        >
          {isMl ? "English" : "മലയാളം"}
        </button>
      </div>

      {/* Hero Section */}
      <section className="px-5 pt-6 pb-8 text-center space-y-5">
        <p className="text-xs tracking-wide text-[#6B5D50]">
          {data.hero.blessing[lang]}
        </p>

        {/* Arched Cover Portrait */}
        <div className="relative mx-auto w-full max-w-[300px] h-[320px] overflow-hidden rounded-t-full border-2 border-[#C59B43]/60 shadow-md bg-[#EFE8D8]">
          <img
            src={data.hero.coverImage}
            alt={`${data.couple.groomName.en} & ${data.couple.brideName.en}`}
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Couple Names */}
        <div className="space-y-1.5 pt-2">
          <h1 className="font-serif text-3xl font-semibold text-[#1F4E3D]">
            {data.couple.groomName[lang]}
          </h1>
          <p className="text-xs uppercase tracking-[0.25em] text-[#C59B43] font-semibold">
            {isMl ? "ഒപ്പം" : "&"}
          </p>
          <h1 className="font-serif text-3xl font-semibold text-[#1F4E3D]">
            {data.couple.brideName[lang]}
          </h1>
        </div>

        {/* Parents */}
        <div className="space-y-1 text-xs text-[#6B5D50] max-w-xs mx-auto leading-relaxed">
          <p>{data.couple.groomParents[lang]}</p>
          <p>{data.couple.brideParents[lang]}</p>
        </div>
      </section>

      {/* Muhurtham & Sadya Card */}
      <section className="px-5 pb-6">
        <div className="rounded-2xl border border-[#C59B43]/40 bg-white p-5 shadow-sm space-y-3 text-center">
          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F4E3D]">
            <Calendar className="h-4 w-4 text-[#C59B43]" />
            <span>{data.hero.dateDisplay[lang]}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs text-[#5C4E42]">
            <Clock className="h-3.5 w-3.5 text-[#C59B43] shrink-0" />
            <span>{data.hero.muhurtham[lang]}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs text-[#5C4E42]">
            <Utensils className="h-3.5 w-3.5 text-[#C59B43] shrink-0" />
            <span>{data.hero.sadyaNote[lang]}</span>
          </div>

          {/* Countdown */}
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#C59B43]/20">
            {[
              [countdown.days, isMl ? "ദിവസം" : "Days"],
              [countdown.hours, isMl ? "മണിക്കൂർ" : "Hours"],
              [countdown.mins, isMl ? "മിനിറ്റ്" : "Mins"],
            ].map(([val, label]) => (
              <div
                key={String(label)}
                className="rounded-xl bg-[#FAF7F0] py-2 border border-[#C59B43]/25"
              >
                <div className="font-serif text-xl font-semibold text-[#1F4E3D]">
                  {val}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-[#8A6A28]">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Celebrations & Venues */}
      <section className="px-5 py-4 space-y-3">
        <h2 className="text-center font-serif text-xl font-semibold text-[#1F4E3D]">
          {isMl ? "ചടങ്ങുകൾ" : "Celebrations"}
        </h2>
        <div className="space-y-3">
          {data.events.map((evt) => (
            <div
              key={evt.id}
              className="rounded-2xl border border-[#C59B43]/35 bg-white p-4 shadow-xs space-y-1.5"
            >
              <h3 className="font-serif text-base font-semibold text-[#1F4E3D]">
                {evt.title[lang]}
              </h3>
              <p className="text-xs font-medium text-[#8A6A28]">
                {evt.dateTime[lang]}
              </p>
              <p className="text-xs text-[#5C4E42]">{evt.venue[lang]}</p>
              {evt.mapUrl && (
                <a
                  href={evt.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#1F4E3D] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#C59B43]" />
                  {isMl ? "ലൊക്കേഷൻ കാണുക" : "View on Google Maps"}
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Photo Gallery */}
      {data.gallery && data.gallery.length > 0 && (
        <section className="px-5 py-5 space-y-3">
          <h2 className="text-center font-serif text-xl font-semibold text-[#1F4E3D]">
            {isMl ? "മനോഹര നിമിഷങ്ങൾ" : "Our Moments"}
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {data.gallery.map((imgUrl, idx) => (
              <div
                key={idx}
                className="aspect-[4/5] overflow-hidden rounded-xl border border-[#C59B43]/40 bg-[#EFE8D8]"
              >
                <img
                  src={imgUrl}
                  alt={`Moment ${idx + 1}`}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* WhatsApp RSVP */}
      <section className="px-5 pt-4">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#1F4E3D] py-3 text-sm font-semibold text-[#FAF7F0] shadow-sm hover:brightness-110 transition"
        >
          <MessageCircle className="h-4 w-4" />
          {isMl ? "വാട്സാപ്പിൽ അറിയിക്കുക" : "RSVP on WhatsApp"}
        </a>
      </section>
    </div>
  );
}