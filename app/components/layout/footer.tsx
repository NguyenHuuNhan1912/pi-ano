import { useI18n } from "~/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-10 border-t border-line px-4 py-6 text-center text-sm text-muted sm:px-8">
      {t.common.madeBy("Nguyễn Hữu Nhân")}
    </footer>
  );
}
