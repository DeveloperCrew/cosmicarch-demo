import fs from "node:fs";
import path from "node:path";
import type { ImgKey, ProjectData } from "@/data/projects";

const ROOT = path.join(process.cwd(), "public", "images", "projects");
const EXT = /(\.(jpe?g|png|webp|avif|jfif|gif))+$/i;

/** "Gallery 1.PNG", "gallery_1.jpg.jpg" and "gallery-1.webp" all become "gallery-1". */
const norm = (s: string) =>
  s.replace(EXT, "").trim().toLowerCase().replace(/[\s_]+/g, "-").replace(/^gallery-?(\d)$/, "gallery-$1");

/** Folder for a project: public/images/projects/<slug>, or a folder whose name matches it loosely. */
function projectDir(slug: string): string | null {
  try {
    const dir = fs.readdirSync(ROOT, { withFileTypes: true }).find((d) => d.isDirectory() && norm(d.name) === slug);
    return dir ? dir.name : null;
  } catch {
    return null;
  }
}

/** Where the file for a slot should be saved (shown inside empty placeholders). */
export const expectedPath = (p: ProjectData, key: ImgKey) => `public/images/projects/${p.slug}/${key}.webp`;

/**
 * Returns the image URL for a slot, or "" (shows a placeholder) if there is no file.
 * Not picky: capital letters, spaces, .jpg/.jpeg/.png/.webp/.avif and doubled extensions all work.
 * Runs on the server only.
 */
export function projectImage(p: ProjectData, key: ImgKey): string {
  if (p.img?.[key]) return p.img[key] as string;
  const folder = projectDir(p.slug);
  if (!folder) return "";
  try {
    const file = fs.readdirSync(path.join(ROOT, folder)).find((f) => norm(f) === key && EXT.test(f));
    return file ? encodeURI(`/images/projects/${folder}/${file}`) : "";
  } catch {
    return "";
  }
}
