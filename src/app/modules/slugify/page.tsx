import type { Metadata } from "next";
import { SlugifyTool } from "@/components/modules/slugify/SlugifyTool";

export const metadata: Metadata = {
  title: "Slugify URL Generator | partnr",
  description:
    "Convert any string into a clean, SEO-friendly, and URL-safe slug with custom delimiters, casing, and accent stripping.",
  keywords: ["slugify", "url slug", "seo url generator", "clean permalink", "partnr"],
};

export default function SlugifyPage() {
  return <SlugifyTool />;
}
