import type { MetadataRoute } from "next";
import { fieldNotes, fieldNoteHref } from "./blog/catalog";
export const dynamic = "force-static";
const site = "https://forhadhossain.me";
export default function sitemap(): MetadataRoute.Sitemap {
  const lastPublished = [...fieldNotes].map(note => note.published).sort().at(-1);
  return [
    { url: site + "/", lastModified: "2026-12-31" },
    { url: site + "/blog/", lastModified: lastPublished },
    ...fieldNotes.map(note => ({ url: site + fieldNoteHref(note.slug), lastModified: note.published })),
  ];
}
