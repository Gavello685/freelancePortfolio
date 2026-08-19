import { site } from "@/content/site";
import { cx } from "@/lib/utils";

type MonogramProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "h-10 w-10 text-sm",
  md: "h-16 w-16 text-xl",
  lg: "h-40 w-40 text-5xl",
};

export function Monogram({ size = "md", className }: MonogramProps) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        "flex items-center justify-center rounded-[10px] bg-ink font-display font-semibold text-paper",
        sizes[size],
        className,
      )}
    >
      {site.shortName}
    </div>
  );
}
