import ThankYouActions from '../../components/ThankYouActions';

// Google Ads conversion page: visitors land here after submitting the booking form.
// Not indexed and not in the sitemap, so search visitors don't count as conversions.
export const metadata = {
  title: 'Thank You',
  description: 'Thank you for your booking request.',
  alternates: { canonical: '/thank-you/' },
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <>
      <section className="bg-navy-950 pt-32 pb-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white">Thank You!</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            WhatsApp should have opened with your booking details.{' '}
            <strong>Please press send there to complete your request.</strong>
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            If WhatsApp did not open, use the button below.
          </p>
          <ThankYouActions />
        </div>
      </section>
    </>
  );
}
