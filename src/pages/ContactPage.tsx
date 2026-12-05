import { CheckCircle2, Clock, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { STORE_CONFIG } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsAppUrl, validatePakistaniPhone } from '../lib/format';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Product & Order Support');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  usePageMeta({
    title: 'Contact & WhatsApp Support — Mastertech',
    description:
      'Call or WhatsApp Mastertech / Siddiq Electric Industry on +92 323 2777786 or +92 333 4005907 for retail orders and wholesale inquiries.',
  });

  const directWaPrimary = buildWhatsAppUrl(
    'Assalam-o-Alaikum Mastertech! I have a question regarding Cheetah products.'
  );
  const directWaSecondary = buildWhatsAppUrl(
    'Assalam-o-Alaikum Mastertech! I would like to inquire about wholesale/retail orders.',
    STORE_CONFIG.secondaryPhoneRaw
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const phoneResult = validatePakistaniPhone(phone);
    if (!phoneResult.valid) {
      setError(phoneResult.error ?? 'Please enter a valid Pakistani mobile number.');
      return;
    }
    if (!message.trim() || message.trim().length < 5) {
      setError('Please write a short message so we can assist you.');
      return;
    }

    setError('');
    const waText = [
      `Assalam-o-Alaikum Mastertech (${inquiryType}):`,
      `Name: ${name.trim()}`,
      `Phone: ${phoneResult.normalized}`,
      `Message: ${message.trim()}`,
    ].join('\n');

    setSubmittedUrl(buildWhatsAppUrl(waText));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="max-w-2xl pb-8 border-b border-brand-border">
        <p className="text-xs font-semibold text-brand-green">Customer &amp; Dealer Support</p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink mt-1">
          Contact Mastertech
        </h1>
        <p className="text-sm sm:text-base text-brand-muted mt-2 leading-relaxed">
          Reach {STORE_CONFIG.manufacturer} directly by Call or WhatsApp for retail Cash on
          Delivery orders, product questions, or wholesale dealer inquiries across Pakistan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
        {/* Left: Direct Contact Channels */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-brand-ink">
              Call / WhatsApp Lines
            </h2>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-brand-green-tint border border-brand-green/15">
                <p className="text-xs font-semibold text-brand-green-dark">Primary Order &amp; WhatsApp Desk</p>
                <a
                  href={`tel:+${STORE_CONFIG.primaryPhoneRaw}`}
                  className="font-display font-bold text-xl text-brand-ink hover:text-brand-green inline-flex items-center gap-2 mt-1 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-brand-green" aria-hidden="true" />
                  <span>{STORE_CONFIG.primaryPhoneDisplay}</span>
                </a>
                <div className="mt-3">
                  <a
                    href={directWaPrimary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] px-4 py-2 rounded-[var(--radius-control)] bg-brand-green hover:bg-brand-green-dark text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-brand-canvas border border-brand-border">
                <p className="text-xs font-semibold text-brand-muted">Secondary Sales &amp; Wholesale Line</p>
                <a
                  href={`tel:+${STORE_CONFIG.secondaryPhoneRaw}`}
                  className="font-display font-bold text-lg text-brand-ink hover:text-brand-green inline-flex items-center gap-2 mt-1 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-brand-green" aria-hidden="true" />
                  <span>{STORE_CONFIG.secondaryPhoneDisplay}</span>
                </a>
                <div className="mt-2.5">
                  <a
                    href={directWaSecondary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-brand-green hover:underline inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border p-6 space-y-3 text-sm text-brand-muted">
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-brand-ink">Support Hours</p>
                <p>Monday – Saturday, 9:00 AM – 8:00 PM PKT</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-brand-ink">{STORE_CONFIG.manufacturer}</p>
                <p>Made in Pakistan · Nationwide Cash on Delivery dispatch</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Inquiry Form (Prepares WhatsApp Message, No Backend Required) */}
        <div className="lg:col-span-7 bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] p-6 sm:p-8">
          <h2 className="font-display font-bold text-xl text-brand-ink">
            Send a Message or Wholesale Inquiry
          </h2>
          <p className="text-sm text-brand-muted mt-1">
            Fill out the form below to prepare a formatted WhatsApp inquiry directly to our desk.
          </p>

          {submittedUrl ? (
            <div className="mt-6 rounded-xl bg-brand-green-tint border border-brand-green/20 p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-brand-green-dark">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <p className="font-display font-semibold text-base">
                  Your message is ready to send on WhatsApp
                </p>
              </div>
              <p className="text-sm text-brand-muted">
                Click the button below to open WhatsApp with your details pre-filled for{' '}
                <span className="font-semibold text-brand-ink tabular-nums">
                  {STORE_CONFIG.primaryPhoneDisplay}
                </span>
                .
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] bg-brand-green hover:bg-brand-green-dark text-white font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedUrl(null)}
                  className="min-h-[44px] px-4 py-2.5 rounded-[var(--radius-control)] border border-brand-border text-brand-ink text-sm font-semibold hover:bg-brand-surface cursor-pointer"
                >
                  Edit Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {error && (
                <div role="alert" className="rounded-xl bg-brand-red-tint border border-brand-red/25 px-4 py-3 text-sm text-brand-red-dark font-medium">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-brand-ink mb-1.5">
                    Your Name <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-control)] border border-brand-border bg-brand-canvas focus:bg-brand-surface focus:border-brand-green focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-brand-ink mb-1.5">
                    Mobile Number <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XX XXXXXXX"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-control)] border border-brand-border bg-brand-canvas focus:bg-brand-surface focus:border-brand-green focus:outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium text-brand-ink mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-control)] border border-brand-border bg-brand-canvas focus:bg-brand-surface focus:border-brand-green focus:outline-none text-sm"
                >
                  <option value="Product & Order Support">Product &amp; Order Support</option>
                  <option value="Wholesale / Dealer Pricing">Wholesale / Dealer Pricing</option>
                  <option value="Delivery & Order Tracking">Delivery &amp; Order Tracking</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-brand-ink mb-1.5">
                  Message <span className="text-brand-red">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us which Cheetah products, quantities, or city you are inquiring about..."
                  className="w-full px-3.5 py-2.5 rounded-[var(--radius-control)] border border-brand-border bg-brand-canvas focus:bg-brand-surface focus:border-brand-green focus:outline-none text-sm"
                />
              </div>

              <button
                type="submit"
                className="min-h-[46px] px-6 py-3 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Prepare WhatsApp Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
