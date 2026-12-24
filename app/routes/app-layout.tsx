import { motion } from "motion/react";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Footer } from "~/components/layout/footer";
import { Header } from "~/components/layout/header";
import { MobileNav } from "~/components/layout/mobile-nav";
import { Sidebar } from "~/components/layout/sidebar";
import { preview, usePreview } from "~/features/playback/preview";
import { useI18n } from "~/i18n";

export default function AppLayout() {
  const { pathname } = useLocation();
  const { t } = useI18n();
  const previewFailed = usePreview((state) => state.failed);
  useEffect(() => preview.stop, [pathname]);

  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col pb-[calc(3.75rem+env(safe-area-inset-bottom))] md:pb-0">
        <Header />
        <motion.main key={pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }} className="flex-1">
          <Outlet />
        </motion.main>
        <Footer />
      </div>
      {previewFailed && (
        <p role="alert" className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 rounded-lg border border-line bg-elevated px-4 py-3 text-sm shadow-lift md:bottom-6">
          {t.song.previewFailed}
        </p>
      )}
      <MobileNav />
    </div>
  );
}
