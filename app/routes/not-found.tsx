import { Link } from "react-router";
import { EmptyState } from "~/components/shared/empty-state";
import { Button } from "~/components/ui/button";
import { getI18n, pageTitle, useI18n } from "~/i18n";

export const meta = () => pageTitle(getI18n().t.errors.pageNotFound);

export default function NotFound() {
  const { t } = useI18n();
  return (
    <EmptyState title={t.errors.pageNotFound} action={<Button asChild><Link to="/">{t.common.goHome}</Link></Button>}>
      {t.errors.pageNotFoundHelp}
    </EmptyState>
  );
}
