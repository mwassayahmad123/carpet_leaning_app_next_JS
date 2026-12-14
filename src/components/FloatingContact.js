import { SITE } from '../data/site';
import { PhoneIcon, WhatsAppIcon } from './Icons';

const buttonClass =
  'flex h-14 w-14 items-center justify-center rounded-full shadow-lg shadow-black/25 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-navy-900';

// WhatsApp and call buttons fixed to the bottom-right corner of every page.
const FloatingContact = () => (
  <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
    <a
      href={SITE.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="WhatsApp"
      className={`${buttonClass} bg-green-700 text-white`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
    <a
      href={SITE.phoneHref}
      aria-label={`Call us on ${SITE.phoneDisplay}`}
      title="Call us"
      className={`${buttonClass} bg-gold-400 text-navy-950`}
    >
      <PhoneIcon className="h-6 w-6" />
    </a>
  </div>
);

export default FloatingContact;
