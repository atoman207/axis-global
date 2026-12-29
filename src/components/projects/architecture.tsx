import type { ProjectCopy } from "@/content/types";

/** The layers of a system from what users see down to what it relies on. */
export function Architecture({ layers }: { layers: ProjectCopy["architecture"] }) {
  return (
    <ol className="relative">
      {layers.map((item, index) => (
        <li key={item.layer} className="relative grid grid-cols-[1.25rem_1fr] gap-x-5 pb-3 last:pb-0">
          <span aria-hidden className="relative flex justify-center">
            {index < layers.length - 1 && <span className="absolute top-9 -bottom-9 w-0.5 bg-signal" />}
            <span className="relative mt-7 size-3 bg-signal" />
          </span>
          <div className="grid gap-x-8 gap-y-1 border bg-white px-6 py-5 md:grid-cols-[13rem_1fr]">
            <h3 className="text-lg">{item.layer}</h3>
            <p>{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
