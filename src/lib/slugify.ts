export interface SlugifyOptions {
  separator: string;
  casing: "lower" | "upper" | "preserve";
  stripSpecialChars: boolean;
  stripAccents: boolean;
  trimSeparators: boolean;
  maxLength: number;
}

export const DEFAULT_SLUGIFY_OPTIONS: SlugifyOptions = {
  separator: "-",
  casing: "lower",
  stripSpecialChars: true,
  stripAccents: true,
  trimSeparators: true,
  maxLength: 120,
};

export function generateSlug(text: string, options: Partial<SlugifyOptions> = {}): string {
  const opts = { ...DEFAULT_SLUGIFY_OPTIONS, ...options };
  let result = text || "";

  // 1. Remove accents/diacritics if selected
  if (opts.stripAccents) {
    result = result.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  // 2. Case transformation
  if (opts.casing === "lower") {
    result = result.toLowerCase();
  } else if (opts.casing === "upper") {
    result = result.toUpperCase();
  }

  // 3. Replace whitespace and unwanted chars
  const sep = opts.separator;
  const escapedSep = sep.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  if (opts.stripSpecialChars) {
    // Replace non-alphanumeric (except separator if it's already there) with separator
    const regex = new RegExp(`[^a-zA-Z0-9${escapedSep}]+`, "g");
    result = result.replace(regex, sep);
  } else {
    // Only replace spaces with separator
    result = result.replace(/\s+/g, sep);
  }

  // 4. Collapse consecutive separators
  if (sep) {
    const multiSepRegex = new RegExp(`${escapedSep}+`, "g");
    result = result.replace(multiSepRegex, sep);
  }

  // 5. Trim leading / trailing separators
  if (opts.trimSeparators && sep) {
    const trimRegex = new RegExp(`^${escapedSep}+|${escapedSep}+$`, "g");
    result = result.replace(trimRegex, "");
  }

  // 6. Max length truncate
  if (opts.maxLength > 0 && result.length > opts.maxLength) {
    result = result.substring(0, opts.maxLength);
    if (opts.trimSeparators && sep) {
      const trimRegex = new RegExp(`${escapedSep}+$`, "g");
      result = result.replace(trimRegex, "");
    }
  }

  return result;
}
