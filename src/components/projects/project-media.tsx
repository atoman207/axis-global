import Image from "next/image";
import type { ProjectSlug } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectImageProps {
  slug: ProjectSlug;
  view: "cover" | "detail" | "mobile";
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** Screenshot of the live product, framed by a single hairline. */
export function ProjectImage({ slug, view, alt, sizes, priority, className }: ProjectImageProps) {
  const mobile = view === "mobile";
  return (
    <Image
      src={`/projects/${slug}/${view}.webp`}
      alt={alt}
      width={mobile ? 585 : 1800}
      height={mobile ? 1266 : 1125}
      sizes={sizes}
      preload={priority}
      className={cn("block h-auto w-full border", className)}
    />
  );
}
