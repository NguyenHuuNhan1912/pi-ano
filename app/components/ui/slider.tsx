import { Slider as Primitive } from "radix-ui";
import { cn } from "~/utils/cn";

interface SliderProps {
  label: string;
  value: number;
  min?: number;
  max: number;
  step: number;
  valueText?: string;
  onChange: (value: number) => void;
  onCommit?: (value: number) => void;
  className?: string;
}

export function Slider({ label, value, min = 0, max, step, valueText, onChange, onCommit, className }: SliderProps) {
  return (
    <Primitive.Root
      className={cn("group relative flex h-6 w-full touch-none select-none items-center", className)}
      value={[value]}
      min={min}
      max={max}
      step={step}
      onValueChange={([next]) => onChange(next)}
      onValueCommit={([next]) => onCommit?.(next)}
    >
      <Primitive.Track className="relative h-1 grow overflow-hidden rounded-full bg-line-strong">
        <Primitive.Range className="absolute h-full bg-accent" />
      </Primitive.Track>
      <Primitive.Thumb aria-label={label} aria-valuetext={valueText} className="block size-4 rounded-full bg-fg shadow-sm transition-transform duration-150 hover:scale-110 active:scale-95" />
    </Primitive.Root>
  );
}
