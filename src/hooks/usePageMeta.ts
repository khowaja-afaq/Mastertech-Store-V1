import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
  jsonLd?: Record<string, unknown> | null;
}

const JSON_LD_SCRIPT_ID = 'mastertech-page-jsonld';

/**
 * Updates document title, meta description, and optional JSON-LD structured data per route.
 */
export function usePageMeta({ title, description, jsonLd }: PageMetaOptions): void {
  useEffect(() => {
    document.title = title;

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;

    const existingScript = document.getElementById(JSON_LD_SCRIPT_ID);
    if (jsonLd) {
      const script = existingScript ?? document.createElement('script');
      script.id = JSON_LD_SCRIPT_ID;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(jsonLd);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }

    return () => {
      if (jsonLd) {
        const el = document.getElementById(JSON_LD_SCRIPT_ID);
        el?.remove();
      }
    };
  }, [title, description, jsonLd]);
}
