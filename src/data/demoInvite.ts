import { InviteContent } from "@/types/invite";

export const DEMO_INVITE: InviteContent = {
  weddingDateISO: "2027-01-24T10:30:00+05:30",
  whatsappNumber: "919876543210",
  couple: {
    groomName: { en: "Arjun", ml: "അർജുൻ" },
    groomParents: {
      en: "Son of Sri. Raghavan & Smt. Lakshmi, Kannur",
      ml: "ശ്രീ. രാഘവന്റെയും ശ്രീമതി. ലക്ഷ്മിയുടെയും മകൻ, കണ്ണൂർ",
    },
    brideName: { en: "Meera", ml: "മീര" },
    brideParents: {
      en: "Daughter of Sri. Suresh & Smt. Geetha, Kochi",
      ml: "ശ്രീ. സുരേഷിന്റെയും ശ്രീമതി. ഗീതയുടെയും മകൾ, കൊച്ചി",
    },
  },
  hero: {
    blessing: {
      en: "With the blessings of our elders, we joyfully invite you to celebrate the wedding of",
      ml: "ഗുരുജനങ്ങളുടെ അനുഗ്രഹാശിസ്സുകളോടെ ഞങ്ങളുടെ വിവാഹ മംഗളകർമ്മത്തിലേക്ക് ഏവരെയും സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു",
    },
    coverImage:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    dateDisplay: {
      en: "Sunday, 24 January 2027",
      ml: "2027 ജനുവരി 24, ഞായറാഴ്ച",
    },
    muhurtham: {
      en: "Muhurtham: 10:30 AM – 11:15 AM",
      ml: "മുഹൂർത്തം: രാവിലെ 10:30 മുതൽ 11:15 വരെ",
    },
    sadyaNote: {
      en: "Followed by traditional Kerala Sadya at 12:00 PM",
      ml: "തുടർന്ന് ഉച്ചയ്ക്ക് 12:00 മണിക്ക് വിഭവസമൃദ്ധമായ സദ്യ",
    },
  },
  events: [
    {
      id: "evt-1",
      title: { en: "Haldi & Sangeet", ml: "ഹൽദിയും സംഗീതും" },
      dateTime: {
        en: "23 Jan 2027 • 5:00 PM",
        ml: "2027 ജനുവരി 23 • വൈകിട്ട് 5:00",
      },
      venue: {
        en: "Green Valley Courtyard, Kannur",
        ml: "ഗ്രീൻ വാലി കോർട്ട്യാർഡ്, കണ്ണൂർ",
      },
      mapUrl: "https://maps.google.com/?q=Kannur+Kerala",
    },
    {
      id: "evt-2",
      title: { en: "Wedding & Sadya", ml: "വിവാഹവും സദ്യയും" },
      dateTime: {
        en: "24 Jan 2027 • 10:30 AM",
        ml: "2027 ജനുവരി 24 • രാവിലെ 10:30",
      },
      venue: {
        en: "Malabar Heritage Auditorium, Kannur",
        ml: "മലബാർ ഹെറിറ്റേജ് ഓഡിറ്റോറിയം, കണ്ണൂർ",
      },
      mapUrl: "https://maps.google.com/?q=Kannur+Kerala",
    },
  ],
  gallery: [
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
  ],
};