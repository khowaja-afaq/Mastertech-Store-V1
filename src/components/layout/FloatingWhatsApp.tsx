import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getProductBySlug } from '../../lib/api';
import { buildProductWhatsAppUrl, buildWhatsAppUrl } from '../../lib/format';

/**
 * Floating bottom-right WhatsApp button.
 * Automatically pre-fills the current product name when viewing a product detail page.
 */
export function FloatingWhatsApp() {
  const location = useLocation();
  const [productName, setProductName] = useState<string | null>(null);

  const isProductPage = location.pathname.startsWith('/product/');

  useEffect(() => {
    let active = true;
    if (!isProductPage) {
      setProductName(null);
      return;
    }

    const slug = location.pathname.replace('/product/', '').split('/')[0];
    if (!slug) {
      setProductName(null);
      return;
    }

    getProductBySlug(slug).then((product) => {
      if (active) {
        setProductName(product?.name ?? null);
      }
    });

    return () => {
      active = false;
    };
  }, [isProductPage, location.pathname]);

  const href = productName
    ? buildProductWhatsAppUrl(productName)
    : buildWhatsAppUrl(
        'Assalam-o-Alaikum Mastertech! I would like to place an order or ask about your Cheetah products.'
      );

  // Lift slightly above mobile sticky bar on product pages so buttons never collide
  const positionClass = isProductPage
    ? 'bottom-20 md:bottom-6 right-4 md:right-6'
    : 'bottom-5 right-4 md:right-6';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        productName
          ? `Order ${productName} on WhatsApp`
          : 'Chat with Mastertech on WhatsApp'
      }
      className={`fixed z-30 ${positionClass} h-12 px-4 rounded-full bg-brand-green hover:bg-brand-green-dark text-white shadow-lg hover:shadow-xl inline-flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5`}
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        {productName ? 'Order on WhatsApp' : 'WhatsApp Us'}
      </span>
    </a>
  );
}
