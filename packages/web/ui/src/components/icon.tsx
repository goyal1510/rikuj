import type { LucideIcon, LucideProps } from "lucide-react";
import { cn } from "../lib/cn";
const physicalSizes = {
  10: "size-2.5",
  14: "size-3.5",
  16: "size-4",
  20: "size-5",
} as const;
/** One physical stroke/size contract for shared interface icons. */
export function UiIcon({
  icon: Icon,
  size = 16,
  className,
  ...props
}: Omit<LucideProps, "size" | "strokeWidth" | "absoluteStrokeWidth"> & {
  icon: LucideIcon;
  size?: 10 | 14 | 16 | 20;
}) {
  return (
    <Icon
      {...props}
      className={cn(className, physicalSizes[size])}
      data-slot="ui-icon"
      size={size}
      strokeWidth={size === 10 ? 1.25 : 1.75}
      absoluteStrokeWidth
      aria-hidden={props["aria-label"] ? undefined : true}
    />
  );
}
