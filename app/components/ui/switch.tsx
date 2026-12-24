import { Switch as Primitive } from "radix-ui";
import { useId } from "react";

interface SwitchRowProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/** A labelled on/off setting; the whole row is clickable. */
export function SwitchRow({ label, description, checked, onChange }: SwitchRowProps) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-6 py-3">
      <label htmlFor={id} className="min-w-0 cursor-pointer">
        <span className="block text-[15px] font-medium">{label}</span>
        {description && <span className="mt-0.5 block text-sm text-muted">{description}</span>}
      </label>
      <Primitive.Root id={id} checked={checked} onCheckedChange={onChange} className="relative h-6 w-10.5 shrink-0 rounded-full bg-line-strong transition-colors duration-200 data-[state=checked]:bg-accent">
        <Primitive.Thumb className="block size-4.5 translate-x-[3px] rounded-full bg-white shadow-sm transition-transform duration-200 data-[state=checked]:translate-x-[21px]" />
      </Primitive.Root>
    </div>
  );
}
