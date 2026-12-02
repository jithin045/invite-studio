import crypto from "crypto";

const RESERVED_SLUGS = new Set([
  "create",
  "edit",
  "manage",
  "dashboard",
  "api",
  "admin",
]);

export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function isValidSlug(slug: string): boolean {
  return slug.length >= 3 && !RESERVED_SLUGS.has(slug);
}

export function generateEditToken(): string {
  return crypto.randomBytes(16).toString("hex");
}

export function hashEditToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}