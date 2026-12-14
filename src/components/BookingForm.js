"use client";

import React, { useState } from 'react';
import { SERVICES } from '../data/services';
import { whatsappLink } from '../data/site';
import { WHATSAPP_LINK_KEY, WHATSAPP_OPENED_KEY } from './ThankYouActions';

const emptyForm = (service = '') => ({
  name: '',
  phone: '',
  email: '',
  postcode: '',
  serviceType: service,
  appointmentDateTime: '',
  message: '',
  consent: false,
});

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-950 placeholder:text-gray-400 focus:ring-2 focus:ring-gold-400 focus:border-gold-400 transition-all duration-200 outline-none';
const labelClass = 'block text-sm font-semibold text-navy-900 mb-2';
const buttonClass =
  'w-full px-6 py-4 rounded-full font-semibold text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 focus-visible:ring-offset-2 transition-colors duration-200';

// Booking form — sends the enquiry to the business via WhatsApp, either straight away
// or from the button on the thank-you page.
const BookingForm = ({ defaultService = '', title = 'Book Your Cleaning' }) => {
  const [formData, setFormData] = useState(emptyForm(defaultService));

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const dateFormatted = formData.appointmentDateTime
      ? new Date(formData.appointmentDateTime).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
      : 'Not specified';

    const whatsappMessage =
      `*New Booking Request*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Email:* ${formData.email || 'Not provided'}\n` +
      `*Address / Postcode:* ${formData.postcode}\n` +
      `*Service:* ${formData.serviceType || 'Not specified'}\n` +
      `*Preferred Date/Time:* ${dateFormatted}\n` +
      `*Message:* ${formData.message || 'No message'}\n\n` +
      `_Sent from the Five Star Carpet Cleaning website_`;

    const link = whatsappLink(whatsappMessage);
    let openNow = e.nativeEvent.submitter?.value === 'whatsapp';
    try {
      window.sessionStorage.setItem(WHATSAPP_LINK_KEY, link);
    } catch {
      // Storage unavailable: the thank-you page can't get the details, so open WhatsApp now.
      openNow = true;
    }
    try {
      window.sessionStorage.setItem(WHATSAPP_OPENED_KEY, openNow ? 'yes' : 'no');
    } catch {
      // Only changes the wording on the thank-you page.
    }
    if (openNow) window.open(link, '_blank');
    setFormData(emptyForm(defaultService));
    // A full page load (not a client-side route change) so the Google tags record the visit.
    window.location.assign('/thank-you/');
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-10 border border-navy-100 border-t-4 border-t-gold-400">
      <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">{title}</h2>
      <p className="text-gray-600 mb-6">Fill in the form, then send your details to us on WhatsApp.</p>

      <form onSubmit={handleSubmit} className="space-y-5" suppressHydrationWarning>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className={labelClass}>Name *</label>
            <input type="text" id="name" name="name" required autoComplete="name" value={formData.name} onChange={handleChange} className={inputClass} placeholder="Your full name" suppressHydrationWarning />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>Phone *</label>
            <input type="tel" id="phone" name="phone" required autoComplete="tel" value={formData.phone} onChange={handleChange} className={inputClass} placeholder="Your phone number" suppressHydrationWarning />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>Email</label>
            <input type="email" id="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} className={inputClass} placeholder="you@example.com" suppressHydrationWarning />
          </div>
          <div>
            <label htmlFor="postcode" className={labelClass}>Address / Postcode *</label>
            <input type="text" id="postcode" name="postcode" required autoComplete="postal-code" value={formData.postcode} onChange={handleChange} className={inputClass} placeholder="e.g. E11 4EY" suppressHydrationWarning />
          </div>
          <div>
            <label htmlFor="serviceType" className={labelClass}>Service required</label>
            <select id="serviceType" name="serviceType" value={formData.serviceType} onChange={handleChange} className={inputClass} suppressHydrationWarning>
              <option value="">Select a service</option>
              {SERVICES.map((service) => (
                <option key={service.slug} value={service.name}>{service.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="appointmentDateTime" className={labelClass}>Preferred date & time</label>
            <input type="datetime-local" id="appointmentDateTime" name="appointmentDateTime" value={formData.appointmentDateTime} onChange={handleChange} className={inputClass} suppressHydrationWarning />
          </div>
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>Message</label>
          <textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange} className={`${inputClass} resize-none`} placeholder="Number of rooms, stains, sofa size, anything we should know..." suppressHydrationWarning />
        </div>

        <label className="flex items-start gap-3 text-sm text-gray-600">
          <input type="checkbox" name="consent" required checked={formData.consent} onChange={handleChange} className="mt-1 h-4 w-4 rounded border-navy-300 accent-navy-900 focus:ring-gold-400" suppressHydrationWarning />
          <span>I agree to Five Star Carpet Cleaning using these details to contact me about my enquiry. *</span>
        </label>

        <div className="flex flex-col sm:flex-row gap-3">
          <button type="submit" value="submit" className={`${buttonClass} text-navy-950 bg-gold-400 hover:bg-gold-300 shadow-lg shadow-gold-500/20`}>
            Submit
          </button>
          <button type="submit" value="whatsapp" className={`${buttonClass} text-white bg-green-700 hover:bg-green-800`}>
            Send via WhatsApp
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
