"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE } from '../data/site';

// The booking form saves the prepared WhatsApp link (with the form details) here. Kept in sessionStorage so their details never appear in the URL.
export const WHATSAPP_LINK_KEY = 'bookingWhatsAppLink';
export const WHATSAPP_OPENED_KEY = 'bookingWhatsAppOpened';

const ThankYouActions = () => {
  const [href, setHref] = useState(SITE.whatsappHref);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(WHATSAPP_LINK_KEY);
      if (saved) setHref(saved);
      setOpened(window.sessionStorage.getItem(WHATSAPP_OPENED_KEY) === 'yes');
    } catch {
      // Storage can be unavailable in private modes; the plain WhatsApp link still works.
    }
  }, []);

  return (
    <>
      <p className="text-lg text-gray-700 leading-relaxed mb-8">
        {opened ? 'WhatsApp should have opened with your details. ' : 'One more step: tap the WhatsApp button below. '}
        <strong>Your request reaches us once you press send in WhatsApp.</strong>
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="px-8 py-4 rounded-full font-semibold text-white bg-green-700 hover:bg-green-800 transition-colors"
      >
        Send via WhatsApp
      </a>
      <Link
        href="/"
        className="px-8 py-4 rounded-full font-semibold text-navy-900 border border-navy-200 hover:border-gold-400 transition-colors"
      >
        Back to Home
      </Link>
      </div>
    </>
  );
};

export default ThankYouActions;
