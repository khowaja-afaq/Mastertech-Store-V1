import { STORE_CONFIG } from '../../data/products';
import { buildWhatsAppUrl } from '../../lib/format';

export function AnnouncementBar() {
  const waHref = buildWhatsAppUrl(
    'Assalam-o-Alaikum Mastertech! I would like to inquire about Cheetah products.'
  );

  return (
    <div className="bg-brand-green-dark text-white text-xs sm:text-[13px] leading-snug">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <span className="font-medium">Original Quality Products</span>
        <span aria-hidden="true" className="text-white/40 hidden sm:inline">|</span>
        <span className="hidden sm:inline">Cash on Delivery Available</span>
        <span aria-hidden="true" className="text-white/40">|</span>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline decoration-white/50 underline-offset-2 hover:decoration-white transition-colors whitespace-nowrap"
        >
          Call/WhatsApp {STORE_CONFIG.primaryPhoneDisplay}
        </a>
      </div>
    </div>
  );
}
