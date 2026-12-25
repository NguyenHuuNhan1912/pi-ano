import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "~/utils/cn";

const buttonVariants = cva(
  "inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,border-color,box-shadow,translate] duration-150 active:translate-y-0.5 disabled:pointer-events-none disabled:opacity-45 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-accent-fill text-on-accent shadow-[inset_0_-3px_0_var(--accent-lip)] hover:bg-accent-fill-hover active:shadow-[inset_0_-1px_0_var(--accent-lip)]",
        secondary: "border border-line-strong bg-transparent text-fg hover:bg-hover",
        ghost: "text-soft hover:bg-hover hover:text-fg",
        danger: "border border-danger/40 text-danger hover:bg-danger/10",
      },
      size: {
        sm: "h-9 rounded-md px-3 text-sm",
        md: "h-11 rounded-lg px-5 text-[15px]",
        lg: "h-13 rounded-lg px-7 text-base",
        icon: "size-10 rounded-md",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";
  return <Component {...(asChild ? {} : { type: "button" as const })} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
