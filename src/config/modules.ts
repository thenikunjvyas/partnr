export interface ModuleItem {
  id: string;
  name: string;
  description: string;
  route: string;
  keywords: string[];
  category: "text" | "developer" | "converter" | "utility";
  badge?: string;
  iconName: "FileCode2" | "Hash" | "Braces" | "Binary" | "Wand2" | "QrCode" | "Cpu";
}

export const MODULE_REGISTRY: ModuleItem[] = [
  {
    id: "slugify",
    name: "Slugify URL Generator",
    description: "Convert strings into SEO-friendly, clean, and URL-safe slugs with custom delimiters and casing.",
    route: "/modules/slugify",
    keywords: ["slug", "slugify", "url", "clean url", "seo", "kebab-case", "permalink", "link formatter"],
    category: "text",
    badge: "Core",
    iconName: "FileCode2",
  },
  {
    id: "json-formatter",
    name: "JSON Beautifier & Validator",
    description: "Format, validate, minify and analyze JSON documents with syntax highlighting.",
    route: "/modules/slugify#json-preview", // upcoming module link preview
    keywords: ["json", "format", "beautify", "lint", "prettify", "parse"],
    category: "developer",
    badge: "Coming Soon",
    iconName: "Braces",
  },
  {
    id: "base64-tool",
    name: "Base64 Encoder & Decoder",
    description: "Encode or decode strings and files into Base64 format instantly.",
    route: "/modules/slugify#base64-preview",
    keywords: ["base64", "encode", "decode", "binary", "ascii"],
    category: "converter",
    badge: "Coming Soon",
    iconName: "Binary",
  },
  {
    id: "hash-generator",
    name: "Cryptographic Hash Generator",
    description: "Generate MD5, SHA-1, SHA-256, and SHA-512 hashes in real-time.",
    route: "/modules/slugify#hash-preview",
    keywords: ["hash", "sha256", "md5", "sha512", "crypto", "checksum"],
    category: "developer",
    badge: "Coming Soon",
    iconName: "Hash",
  },
];
