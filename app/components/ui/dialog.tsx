import { Dialog as Primitive } from "radix-ui";
import type { ReactNode } from "react";
import { Button } from "./button";
import { CloseIcon } from "~/components/ui/icons";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** `drawer` slides in from the right edge. */
  variant?: "modal" | "drawer";
  /** `wide` gives a modal room for reading. */
  size?: "normal" | "wide";
  /** A click outside doesn't close it, for when closing loses something. */
  persistent?: boolean;
  children: ReactNode;
}

const PANEL = {
  modal:
    "left-1/2 top-1/2 max-h-[90dvh] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-line p-6 data-[state=open]:animate-[rise-in_240ms_cubic-bezier(0.2,0.8,0.2,1)] data-[state=closed]:animate-[sink-out_140ms_ease-in_forwards]",
  drawer:
    "inset-y-0 right-0 w-[min(24rem,100vw)] border-l border-line p-6 data-[state=open]:animate-[drawer-in_300ms_cubic-bezier(0.2,0.8,0.2,1)] data-[state=closed]:animate-[drawer-out_200ms_ease-in_forwards]",
};

export function Dialog({ open, onOpenChange, title, description, variant = "modal", size = "normal", persistent, children }: DialogProps) {
  const { t } = useI18n();
  return (
    <Primitive.Root open={open} onOpenChange={onOpenChange}>
      <Primitive.Portal>
        <Primitive.Overlay
          className={cn(
            "fixed inset-0 z-50 data-[state=closed]:animate-[fade-out_160ms_ease-in_forwards] data-[state=open]:animate-[fade-in_200ms_ease-out]",
            variant === "modal" ? "bg-black/60 backdrop-blur-sm" : "bg-black/30",
          )}
        />
        <Primitive.Content onInteractOutside={(event) => persistent && event.preventDefault()} className={cn("fixed z-50 overflow-y-auto bg-elevated shadow-lift outline-none", PANEL[variant], variant === "modal" && (size === "wide" ? "w-[min(64rem,calc(100vw-2rem))]" : "w-[min(26rem,calc(100vw-2rem))]"))} {...(description ? {} : { "aria-describedby": undefined })}>
          <div className="flex items-start justify-between gap-4">
            <Primitive.Title className="text-xl font-semibold tracking-tight">{title}</Primitive.Title>
            <Primitive.Close asChild>
              <Button variant="ghost" size="icon" className="-mr-2 -mt-2" aria-label={t.common.close}>
                <CloseIcon className="size-5" />
              </Button>
            </Primitive.Close>
          </div>
          {description && <Primitive.Description className="mt-1 text-sm text-soft">{description}</Primitive.Description>}
          {children}
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
