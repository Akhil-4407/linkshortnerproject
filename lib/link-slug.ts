export const MAX_LINK_SLUG_LENGTH = 16;

const reservedLinkSlugs = new Set(["dashboard"]);

export function normalizeLinkSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function isReservedLinkSlug(slug: string) {
  return reservedLinkSlugs.has(slug);
}
