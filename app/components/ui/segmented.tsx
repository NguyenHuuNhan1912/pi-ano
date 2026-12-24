import { motion } from "motion/react";
import { RadioGroup } from "radix-ui";
import { useId, type ReactNode } from "react";
import { cn } from "~/utils/cn";

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: readonly { value: T; label: ReactNode; ariaLabel?: string }[];
  onChange: (value: T) => void;
  className?: string;
}

export function Segmented<T extends string>({ label, value, options, onChange, className }: SegmentedProps<T>) {
  const id = useId();
  return (
    <RadioGroup.Root aria-label={label} value={value} onValueChange={(next) => onChange(next as T)} orientation="horizontal" className={cn("inline-flex rounded-md bg-hover p-0.5", className)}>
      {options.map((option) => (
        <RadioGroup.Item
          key={option.value}
          value={option.value}
          aria-label={option.ariaLabel}
          className="relative flex h-9 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-sm px-3 text-sm font-medium text-muted transition-colors duration-200 hover:text-fg data-[state=checked]:text-fg"
        >
          {option.value === value && (
            <motion.span layoutId={id} transition={{ type: "spring", bounce: 0.15, duration: 0.4 }} className="absolute inset-0 rounded-sm bg-elevated shadow-[0_1px_3px_rgb(0_0_0/0.18)] dark:bg-white/12" />
          )}
          <span className="relative flex items-center gap-1.5">{option.label}</span>
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}
