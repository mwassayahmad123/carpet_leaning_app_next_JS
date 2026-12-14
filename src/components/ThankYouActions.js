"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE } from '../data/site';

// The booking form saves the prepared WhatsApp link here, so the visitor can reopen it
// if the new tab was blocked. Kept in sessionStorage so their details never appear in the URL.
export const WHATSAPP_LINK_KEY = 'bookingWhatsAppLink';

const ThankYouActions = () => {
  const [href, setHref] = useState(SITE.whatsappHref);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(WHATSAPP_LINK_KEY);
      if (saved) setHref(saved);
    } catch {
      // Storage can be unavailable in private modes; the plain WhatsApp link still works.
    }
  }, []);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="px-8 py-4 rounded-full font-semibold text-navy-950 bg-gold-400 hover:bg-gold-300 transition-colors"
      >
        Open WhatsApp
      </a>
      <Link
        href="/"
        className="px-8 py-4 rounded-full font-semibold text-navy-900 border border-navy-200 hover:border-gold-400 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default ThankYouActions;
