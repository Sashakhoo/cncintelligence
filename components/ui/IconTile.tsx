import type { Icon } from "@tabler/icons-react";
import { cn } from "./cn";

/** Icon in a tinted square. Colour follows the nearest --accent (mint by default). */
export function IconTile({ icon: I, className }: { icon: Icon; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "accent-tint inline-flex size-11 shrink-0 items-center justify-center rounded-[10px] border",
        className,
      )}
    >
      <I size={22} stroke={1.75} />
    </span>
  );
}
