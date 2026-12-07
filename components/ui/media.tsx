import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { clsx } from "clsx";
import type { ReactNode } from "react";

/**
 * Photography slot. If /public/images/<name>.(jpg|webp|avif) exists at build
 * time it is rendered with next/image; otherwise the provided art-directed
 * fallback (a code-drawn architectural plate) is shown. See docs/PHOTOGRAPHY.md.
 */
const exts = ["avif", "webp", "jpg", "jpeg"];
function findPhoto(name: string) {
  for (const ext of exts) {
    const rel = `/images/${name}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", rel))) return rel;
  }
  return null;
}

export function Media({
  name,
  alt,
  fallback,
  className,
  priority,
  sizes = "100vw",
  overlay = true,
}: {
  name: string;
  alt: string;
  fallback: ReactNode;
  className?: string;
  priority?: boolean;
  sizes?: string;
  overlay?: boolean;
}) {
  const src = findPhoto(name);
  return (
    <div className={clsx("overflow-hidden", !/\babsolute\b/.test(className ?? "") && "relative", className)}>
      {src ? (
        <>
          <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
          {overlay && <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/20" />}
        </>
      ) : (
        fallback
      )}
    </div>
  );
}

export const hasPhoto = (name: string) => findPhoto(name) !== null;
