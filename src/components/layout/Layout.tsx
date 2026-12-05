import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MiniCartDrawer } from '../cart/MiniCartDrawer';
import { AnnouncementBar } from './AnnouncementBar';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-brand-canvas text-brand-ink">
      <AnnouncementBar />
      <Header />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MiniCartDrawer />
      <FloatingWhatsApp />
    </div>
  );
}
