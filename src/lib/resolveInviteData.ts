import { DEMO_INVITE } from "@/data/demoInvite";
import { DeepPartial, InviteContent } from "@/types/invite";

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeWithFallback<T>(draft: unknown, fallback: T): T {
  // If draft is missing, return fallback
  if (draft === undefined || draft === null) {
    return fallback;
  }

  // Blank or whitespace-only strings fall back to default text
  if (typeof fallback === "string") {
    return (
      typeof draft === "string" && draft.trim().length > 0 ? draft : fallback
    ) as T;
  }

  // Respect explicit array edits (even if user cleared all optional items)
  if (Array.isArray(fallback)) {
    return (Array.isArray(draft) ? draft : fallback) as T;
  }

  // Recursively merge nested objects (couple, hero, BilingualText)
  if (isPlainObject(fallback) && isPlainObject(draft)) {
    const result: Record<string, unknown> = {};
    for (const key of Object.keys(fallback)) {
      result[key] = mergeWithFallback(draft[key], fallback[key]);
    }
    return result as T;
  }

  return (draft as T) ?? fallback;
}

export function resolveInviteData(
  draft?: DeepPartial<InviteContent> | null,
  defaults: InviteContent = DEMO_INVITE
): InviteContent {
  if (!draft) return defaults;
  return mergeWithFallback(draft, defaults);
}