import type { ReactNode } from "react";
import { Select as Primitive } from "radix-ui";
import { ChevronDownIcon, TickIcon } from "~/components/ui/icons";
import { cn } from "~/utils/cn";

interface SelectProps<T extends string> {
  label: string;
  value: T;
  options: readonly { value: T; label: string; icon?: ReactNode }[];
  onChange: (value: T) => void;
  disabled?: boolean;
  /** Shows only the icon of the current choice, where space is short. */
  compact?: boolean;
  className?: string;
}

export function Select<T extends string>({ label, value, options, onChange, disabled, compact, className }: SelectProps<T>) {
  const current = options.find((option) => option.value === value);
  return (
    <Primitive.Root value={value} onValueChange={(next) => onChange(next as T)} disabled={disabled}>
      <Primitive.Trigger
        aria-label={current?.icon ? `${label}: ${current.label}` : label}
        title={compact ? label : undefined}
        className={cn("inline-flex h-10 items-center justify-between gap-2 rounded-md border border-line-strong px-3 text-sm font-medium transition-colors duration-200 hover:bg-hover disabled:pointer-events-none disabled:opacity-45", compact && "gap-1.5 border-transparent px-2", className)}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {current?.icon}
          <span className={cn("truncate", compact && "sr-only")}>
            <Primitive.Value />
          </span>
        </span>
        <ChevronDownIcon className="-mr-1 size-5 shrink-0 text-muted" aria-hidden />
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Content position="popper" sideOffset={6} className="z-60 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden rounded-lg border border-line bg-elevated p-1 shadow-lift data-[state=open]:animate-[rise-in_160ms_ease-out]">
          <Primitive.Viewport>
            {options.map((option) => (
              <Primitive.Item key={option.value} value={option.value} className="flex h-9 cursor-pointer select-none items-center justify-between gap-6 rounded-sm px-3 text-sm text-soft outline-none data-[highlighted]:bg-hover data-[highlighted]:text-fg data-[state=checked]:text-fg">
                <span className="flex items-center gap-2.5">
                  {option.icon}
                  <Primitive.ItemText>{option.label}</Primitive.ItemText>
                </span>
                <Primitive.ItemIndicator>
                  <TickIcon className="size-4 text-accent-ink" aria-hidden />
                </Primitive.ItemIndicator>
              </Primitive.Item>
            ))}
          </Primitive.Viewport>
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
