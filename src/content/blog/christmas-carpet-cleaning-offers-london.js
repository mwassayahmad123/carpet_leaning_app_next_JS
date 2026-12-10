import Link from 'next/link';
import { inlineLinkClass } from '../../components/LinkedText';
import image from './christmas-carpet-cleaning-offers-london.webp';

const A = ({ href, children }) => (
  <Link href={href} className={inlineLinkClass.light}>
    {children}
  </Link>
);

const Item = ({ label, children }) => (
  <li>
    <strong>{label}:</strong> {children}
  </li>
);

export const post = {
  slug: 'christmas-carpet-cleaning-offers-london',
  title: 'Christmas Carpet Cleaning Offers in London – Enjoy 15% Off with Five Star Carpet Cleaning',
  seoTitle: 'Christmas Carpet Cleaning Offers London – 15% Off | Five Star',
  metaDescription:
    'Get 15% off eligible professional carpet cleaning in London this Christmas. Fresh carpets and sofas before your guests arrive. Book early with Five Star.',
  excerpt:
    'Enjoy 15% off eligible professional carpet cleaning in London this Christmas: why to clean before the celebrations, sofa and rug care, when to book and how.',
  datePublished: '2026-12-10',
  image: {
    src: image,
    alt: 'Christmas carpet cleaning offer in London with 15% off from Five Star Carpet Cleaning.',
  },
  cta: {
    title: 'Book Your Christmas Carpet Cleaning Today and Enjoy 15% OFF!',
    text: 'Call or WhatsApp us to discuss your requirements, confirm the Christmas discount and book your appointment.',
    whatsappText: "Hi, I'd like to book the 15% Christmas carpet cleaning offer.",
  },
  faqs: [
    {
      question: 'Are there Christmas carpet cleaning offers in London?',
      answer:
        'Five Star Carpet Cleaning is promoting a special Christmas offer of 15% off eligible professional carpet cleaning services. Contact the team to confirm the offer and booking conditions.',
    },
    {
      question: 'Why should I book carpet cleaning before Christmas?',
      answer:
        'Booking before Christmas helps refresh your carpets before family gatherings and visitors arrive. It also gives your carpets time to dry before you use the rooms for celebrations.',
    },
    {
      question: 'Does Five Star Carpet Cleaning offer sofa cleaning?',
      answer:
        'Yes. Five Star Carpet Cleaning provides carpet and upholstery cleaning services. Visit our upholstery and sofa cleaning page to learn more.',
      link: { text: 'upholstery and sofa cleaning page', href: '/services/upholstery-sofa-cleaning/' },
    },
    {
      question: 'How long does professional carpet cleaning take?',
      answer:
        'Cleaning time depends on the number of rooms, carpet condition, size and cleaning method. Your cleaning provider can give you a more accurate estimate when discussing your booking.',
    },
    {
      question: 'How can I book the Christmas carpet cleaning discount?',
      answer:
        'Contact Five Star Carpet Cleaning to discuss your requirements, confirm the 15% Christmas discount and arrange an available appointment.',
      link: { text: 'Contact Five Star Carpet Cleaning', href: '/contact/' },
    },
    {
      question: 'Should I book carpet cleaning in advance for Christmas?',
      answer: 'Yes. Booking early is recommended because cleaning appointments can become busy during the festive season.',
    },
  ],
};

// Article body (everything between the featured image and the FAQ section).
export const Body = () => (
  <>
    <h2>Introduction</h2>
    <p>
      Christmas is a special time of year when families come together, welcome guests and enjoy festive celebrations.
      Before decorating your home and inviting friends and family over, it is worth making sure your carpets, sofas and
      upholstery are clean and fresh.
    </p>
    <p>
      To help you prepare for the festive season, Five Star Carpet Cleaning is offering a special{' '}
      <strong>15% Christmas discount</strong> on eligible professional carpet cleaning services in London. Whether your
      carpets need a deep clean or your sofa needs refreshing, our professional cleaning services can help make your home
      feel more comfortable and welcoming.
    </p>
    <p>Take advantage of our Christmas carpet cleaning offers London and get your home ready for the celebrations.</p>

    <h2>Why Should You Clean Your Carpets Before Christmas?</h2>
    <p>
      During the festive season, carpets often experience more foot traffic than usual. Family gatherings, visitors, food
      spills and everyday activities can leave carpets looking dull and dirty.
    </p>
    <p>Cleaning your carpets before Christmas can help you:</p>
    <ul>
      <li>Remove everyday dirt and dust.</li>
      <li>Refresh carpets before guests arrive.</li>
      <li>Improve the overall appearance of your rooms.</li>
      <li>Address common food and drink stains.</li>
      <li>Make your living space feel cleaner and more comfortable.</li>
    </ul>
    <p>
      Booking <A href="/services/carpet-cleaning/">professional carpet cleaning in London</A> before Christmas also gives
      you more time to prepare other parts of your home for the festive celebrations.
    </p>

    <h2>Special Christmas Carpet Cleaning Discount – Get 15% Off</h2>
    <p>
      Looking for Christmas carpet cleaning deals in London? Five Star Carpet Cleaning is offering a special festive
      discount to help homeowners prepare their properties for Christmas.
    </p>
    <p>
      Enjoy <strong>15% OFF eligible professional carpet cleaning services</strong> and give your carpets the attention
      they need before the holiday season.
    </p>
    <p>
      Our professional cleaning service is suitable for carpets that have collected everyday dirt, dust, marks and stains.
    </p>

    <h3>What Can You Expect from Our Carpet Cleaning Service?</h3>
    <p>Our carpet cleaning service focuses on refreshing your carpets and improving their appearance.</p>
    <p>Depending on your carpet type and condition, the service may include:</p>
    <ul>
      <li>Initial carpet inspection.</li>
      <li>Suitable cleaning method selection.</li>
      <li>Treatment of appropriate stains and marks.</li>
      <li>Professional carpet cleaning.</li>
      <li>Final inspection of the cleaned area.</li>
    </ul>
    <p>
      Every carpet is different, so the cleaning method is selected according to its material, condition and cleaning
      requirements.
    </p>
    <p>
      <strong>Don&apos;t miss our Christmas carpet cleaning discounts London.</strong> Contact our team to discuss your
      requirements and arrange your booking.
    </p>

    <h2>Get Your Sofas Ready for Christmas with Professional Cleaning</h2>
    <p>
      Carpets are not the only part of your home that needs attention before Christmas. Sofas and upholstered furniture are
      used every day and can collect dust, dirt, body oils and everyday marks.
    </p>
    <p>
      If you are preparing your living room for Christmas guests,{' '}
      <A href="/services/upholstery-sofa-cleaning/">professional sofa and upholstery cleaning</A> can help refresh your
      furniture.
    </p>

    <h3>Why Is Christmas Sofa Cleaning Important?</h3>
    <p>
      Your sofa is often one of the most frequently used pieces of furniture in your home. Over time, regular use can
      affect its appearance and freshness.
    </p>
    <p>Professional sofa cleaning can help:</p>
    <ul>
      <li>Remove everyday surface dirt.</li>
      <li>Refresh fabric upholstery.</li>
      <li>Address suitable stains and marks.</li>
      <li>Improve the appearance of your furniture.</li>
      <li>Prepare your living room for Christmas visitors.</li>
    </ul>
    <p>
      If your sofa needs attention, ask our team about available Christmas sofa cleaning offers and suitable cleaning
      options.
    </p>

    <h2>Festive Carpet Cleaning Offers for London Homes</h2>
    <p>
      Christmas preparations can become busy, especially when you have several rooms to organise. A professional cleaning
      service can save time and help you prepare your home more efficiently.
    </p>
    <p>
      Our festive carpet cleaning offers are designed to help customers arrange professional cleaning before the holiday
      celebrations.
    </p>
    <p>
      You may also want to refresh your rugs before Christmas. Explore our{' '}
      <A href="/services/rug-cleaning/">professional rug cleaning service</A> for suitable cleaning options for wool,
      Persian, Oriental and modern rugs.
    </p>

    <h3>When Should You Book Carpet Cleaning Before Christmas?</h3>
    <p>It is a good idea to arrange your cleaning appointment in advance, particularly during the busy festive period.</p>
    <p>Consider booking:</p>
    <ul>
      <li>Before putting up Christmas decorations.</li>
      <li>Before hosting family gatherings.</li>
      <li>After completing your main household cleaning.</li>
      <li>Early enough to allow carpets to dry before guests arrive.</li>
    </ul>
    <p>
      Carpet drying times depend on the carpet material, cleaning method, ventilation and indoor conditions. Your cleaning
      professional can provide guidance after assessing your carpets.
    </p>

    <h2>What About Christmas Stains and Pet Odours?</h2>
    <p>
      Christmas gatherings can sometimes lead to accidental food and drink spills. Homes with pets may also experience
      unexpected stains and unpleasant odours.
    </p>
    <p>Prompt attention can help prevent some stains from becoming more difficult to treat.</p>
    <p>
      For suitable pet-related marks and smells, learn more about our{' '}
      <A href="/services/stain-removal/">pet stain and odour removal service</A>.
    </p>
    <p>
      Always check the carpet material before applying household cleaning products, as some products can damage fibres or
      affect carpet colours.
    </p>

    <h2>Why Choose Five Star Carpet Cleaning?</h2>
    <p>Choosing a professional carpet cleaning company can make a difference when preparing your home for Christmas.</p>
    <p>Five Star Carpet Cleaning provides professional carpet and upholstery cleaning services for customers in London.</p>
    <p>Here are some reasons to consider our services:</p>

    <h3>Professional Cleaning Approach</h3>
    <p>
      Different carpet and upholstery materials require different cleaning methods. Our cleaning approach considers the
      material and condition of the item being cleaned.
    </p>

    <h3>Attention to Detail</h3>
    <p>We focus on treating everyday dirt, marks and stains using suitable cleaning methods.</p>

    <h3>Carpet and Upholstery Cleaning</h3>
    <p>You can discuss your carpet, sofa and upholstery cleaning requirements with our team.</p>

    <h3>Special Christmas Discount</h3>
    <p>
      Our festive promotion offers customers 15% off eligible professional carpet cleaning bookings, subject to the
      confirmed offer terms.
    </p>
    <p>Contact us to confirm the offer, eligibility and available appointment dates.</p>

    <h2>How to Book Your Christmas Carpet Cleaning Service</h2>
    <p>Getting your home ready for Christmas does not need to be complicated.</p>
    <p>Follow these simple steps to arrange your cleaning appointment:</p>
    <ul>
      <Item label="Contact Five Star Carpet Cleaning">
        Get in touch with our team to discuss your cleaning requirements.
      </Item>
      <Item label="Describe Your Cleaning Needs">
        Tell us whether you need carpet, sofa or upholstery cleaning.
      </Item>
      <Item label="Confirm Your Christmas Offer">
        Ask about the 15% discount and check which services are eligible.
      </Item>
      <Item label="Arrange Your Appointment">Choose an available appointment that suits your schedule.</Item>
      <Item label="Prepare Your Home">
        Get your rooms ready for professional cleaning and enjoy a fresher home for Christmas.
      </Item>
    </ul>
    <p>We recommend booking early because appointment availability may be limited during the festive season.</p>

    <h2>Make Your Home Christmas-Ready with Five Star Carpet Cleaning</h2>
    <p>
      A clean and comfortable home makes Christmas celebrations even more enjoyable. From refreshing your carpets to giving
      your sofas some extra attention, professional cleaning can help prepare your living space for family and friends.
    </p>
    <p>
      Take advantage of our special Christmas carpet cleaning offers London and enjoy{' '}
      <strong>15% OFF eligible carpet cleaning services</strong> with Five Star Carpet Cleaning.
    </p>
    <p>
      Don&apos;t leave your festive cleaning until the last minute.{' '}
      <A href="/contact/">Contact Five Star Carpet Cleaning</A> today to discuss your requirements, confirm the Christmas
      discount and book your appointment.
    </p>
    <p>
      <strong>Book Your Christmas Carpet Cleaning Today and Enjoy 15% OFF!</strong>
    </p>
  </>
);

// Rendered after the FAQ section. This article ends with its FAQs.
export const Conclusion = () => null;
