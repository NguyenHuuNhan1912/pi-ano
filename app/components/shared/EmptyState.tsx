import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, children, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center px-6 py-20 text-center">
      <div className="mb-6 flex h-14 items-end gap-1" aria-hidden="true">
        {[60, 100, 40, 80, 55].map((height, index) => (
          <span key={index} className="w-2 rounded-full bg-line-strong" style={{ height: `${height}%` }} />
        ))}
      </div>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 max-w-sm text-pretty text-soft">{children}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
