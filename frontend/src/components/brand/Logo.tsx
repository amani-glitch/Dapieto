import { Pizza } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/cn";

/**
 * DaPietro wordmark: a crimson pizza badge next to the "DaPietro" name.
 * Crisp at any size and on-brand (crimson) without depending on the bitmap logo.
 */
export function Logo({
  withText = true,
  className,
  to = "/",
}: {
  withText?: boolean;
  className?: string;
  to?: string;
}) {
  return (
    <Link to={to} className={cn("flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-fg ring-1 ring-primary/40"
      >
        <Pizza className="h-5 w-5" />
      </span>
      {withText && (
        <span className="font-display text-xl font-semibold tracking-tight">
          Da<span className="text-primary">Pietro</span>
        </span>
      )}
    </Link>
  );
}
