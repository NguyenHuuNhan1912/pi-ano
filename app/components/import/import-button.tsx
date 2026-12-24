import { FileMusic } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { Button } from "~/components/ui/button";
import { useI18n } from "~/i18n";

const ImportDialog = lazy(() => import("./import-dialog"));

export function ImportButton({ variant = "secondary" }: { variant?: "primary" | "secondary" }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={variant} onClick={() => setOpen(true)}>
        <FileMusic className="size-5" aria-hidden />
        {t.import.button}
      </Button>
      {open && (
        <Suspense>
          <ImportDialog onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
