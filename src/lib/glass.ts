import { cn } from "./utils";

/** Premium glass surface — blur, subtle fill, hairline border */
export function glassPanel(className?: string) {
  return cn(
    "border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset] backdrop-blur-xl",
    className,
  );
}
