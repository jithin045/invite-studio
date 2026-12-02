export type Language = "en" | "ml";

export type TemplateId = "royal-scroll" | "cinematic-reel";

export interface BilingualText {
  en: string;
  ml: string;
}

export interface InviteEvent {
  id: string;
  title: BilingualText;
  dateTime: BilingualText;
  venue: BilingualText;
  mapUrl: string;
}

export interface InviteContent {
  couple: {
    groomName: BilingualText;
    brideName: BilingualText;
    groomParents: BilingualText;
    brideParents: BilingualText;
  };
  hero: {
    blessing: BilingualText;
    dateDisplay: BilingualText;
    muhurtham: BilingualText;
    sadyaNote: BilingualText;
    coverImage: string;
  };
  weddingDateISO: string;
  whatsappNumber: string;
  events: InviteEvent[];
  gallery: string[];
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? Array<U>
    : T[K] extends object
    ? DeepPartial<T[K]>
    : T[K];
};