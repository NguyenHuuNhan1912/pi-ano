import type { ReactNode } from "react";
import { cn } from "~/utils/cn";

export function Page({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto max-w-7xl px-4 py-8 sm:px-8", className)}>{children}</div>;
}
