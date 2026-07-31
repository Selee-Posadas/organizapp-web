interface InitialsOptions {
  maxChars?: number;
  ignoreConnectors?: boolean;
}

const CONNECTORS = new Set(["de", "del", "y", "e", "la", "las", "los", "el", "a", "en"]);

export const getInitials = (text?: string | null, options: InitialsOptions = {}): string => {
  if (!text || typeof text !== "string") return "?";

  const { maxChars, ignoreConnectors = true } = options;

  let words = text.trim().split(/\s+/);

  if (ignoreConnectors && words.length > 1) {
    const filtered = words.filter((w) => !CONNECTORS.has(w.toLowerCase()));
    if (filtered.length > 0) words = filtered;
  }

  if (text.toLocaleLowerCase().includes('inglés')) return text;

  let initials = words
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  if (maxChars && maxChars > 1) {
    initials = initials.slice(0, maxChars);
  }

  return initials;
};