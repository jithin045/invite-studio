"use client";

import { Plus, Trash2 } from "lucide-react";
import { InviteEvent } from "@/types/invite";

interface EventsEditorProps {
  events: InviteEvent[];
  onChange: (next: InviteEvent[]) => void;
  inputClass: string;
}

export default function EventsEditor({
  events,
  onChange,
  inputClass,
}: EventsEditorProps) {
  const updateEvent = (
    index: number,
    updater: (evt: InviteEvent) => InviteEvent
  ) => {
    onChange(events.map((evt, i) => (i === index ? updater(evt) : evt)));
  };

  const addEvent = () => {
    onChange([
      ...events,
      {
        id: `evt-${Date.now()}`,
        title: { en: "Reception", ml: "സൽക്കാരം" },
        dateTime: {
          en: "24 Jan 2027 • 6:00 PM",
          ml: "2027 ജനുവരി 24 • വൈകിട്ട് 6:00",
        },
        venue: { en: "Auditorium Name, City", ml: "ഓഡിറ്റോറിയം, സ്ഥലം" },
        mapUrl: "https://maps.google.com",
      },
    ]);
  };

  return (
    <section className="rounded-2xl border border-[#C59B43]/30 bg-white p-4 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[#1F4E3D]">
          Celebrations & Venues
        </h3>
        <button
          type="button"
          onClick={addEvent}
          className="inline-flex items-center gap-1 rounded-lg bg-[#FAF7F0] border border-[#C59B43]/40 px-2.5 py-1 text-xs font-medium text-[#1F4E3D]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Event
        </button>
      </div>

      <div className="space-y-4">
        {events.map((evt, idx) => (
          <div
            key={evt.id}
            className="rounded-xl border border-[#C59B43]/25 bg-[#FAF7F0]/60 p-3 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#8A6A28]">
                Event #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() => onChange(events.filter((_, i) => i !== idx))}
                className="text-xs text-red-600 inline-flex items-center gap-1 hover:underline"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                className={inputClass}
                placeholder="Title (EN)"
                value={evt.title.en}
                onChange={(e) =>
                  updateEvent(idx, (item) => ({
                    ...item,
                    title: { ...item.title, en: e.target.value },
                  }))
                }
              />
              <input
                className={`${inputClass} lang-ml`}
                placeholder="Title (ML)"
                value={evt.title.ml}
                onChange={(e) =>
                  updateEvent(idx, (item) => ({
                    ...item,
                    title: { ...item.title, ml: e.target.value },
                  }))
                }
              />
              <input
                className={inputClass}
                placeholder="Date & Time (EN)"
                value={evt.dateTime.en}
                onChange={(e) =>
                  updateEvent(idx, (item) => ({
                    ...item,
                    dateTime: { ...item.dateTime, en: e.target.value },
                  }))
                }
              />
              <input
                className={`${inputClass} lang-ml`}
                placeholder="Date & Time (ML)"
                value={evt.dateTime.ml}
                onChange={(e) =>
                  updateEvent(idx, (item) => ({
                    ...item,
                    dateTime: { ...item.dateTime, ml: e.target.value },
                  }))
                }
              />
              <input
                className={inputClass}
                placeholder="Venue (EN)"
                value={evt.venue.en}
                onChange={(e) =>
                  updateEvent(idx, (item) => ({
                    ...item,
                    venue: { ...item.venue, en: e.target.value },
                  }))
                }
              />
              <input
                className={`${inputClass} lang-ml`}
                placeholder="Venue (ML)"
                value={evt.venue.ml}
                onChange={(e) =>
                  updateEvent(idx, (item) => ({
                    ...item,
                    venue: { ...item.venue, ml: e.target.value },
                  }))
                }
              />
              <input
                className={`${inputClass} sm:col-span-2`}
                placeholder="Google Maps URL"
                value={evt.mapUrl}
                onChange={(e) =>
                  updateEvent(idx, (item) => ({
                    ...item,
                    mapUrl: e.target.value,
                  }))
                }
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}