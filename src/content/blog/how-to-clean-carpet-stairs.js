import Link from 'next/link';
import { inlineLinkClass } from '../../components/LinkedText';
import image from './how-to-clean-carpet-stairs.webp';

const A = ({ href, children }) => (
  <Link href={href} className={inlineLinkClass.light}>
    {children}
  </Link>
);

const Item = ({ label, children }) => (
  <li>
    <strong>{label}</strong> {children}
  </li>
);

export const post = {
  slug: 'how-to-clean-carpet-stairs',
  title: 'How to Clean Carpet Stairs: Remove Dirt and Stains',
  seoTitle: 'How to Clean Carpet Stairs: Remove Dirt and Stains',
  metaDescription:
    'Learn how to clean carpet stairs, remove dirt and stains, clean stair carpet by hand and keep stairs looking fresh with practical tips.',
  excerpt:
    'How to clean carpet stairs by hand, remove dirt and stains, avoid common mistakes and know when to call a professional.',
  datePublished: '2026-12-30',
  image: {
    src: image,
    alt: 'Clean carpeted stairs in a London home, showing how to clean stair carpet and remove dirt and stains.',
  },
  cta: {
    title: 'Get a Free Quote for Stair Carpet Cleaning',
    text: 'Stair carpets looking dirty, dull or stained? Call or WhatsApp us for a free, no-obligation quote.',
    whatsappText: "Hi, I'd like a quote for stair carpet cleaning.",
  },
  faqs: [
    {
      question: 'How often should I clean carpet stairs?',
      answer:
        'Vacuum regularly, especially in busy households. Spot-clean spills straight away and book a deeper clean when dirt or staining builds up.',
    },
    {
      question: 'What is the best way to clean carpet stairs?',
      answer:
        'Vacuum each step thoroughly first. For small marks, use a tested carpet-safe cleaner and a clean cloth, and avoid heavy scrubbing and excess water.',
    },
    {
      question: 'Can I clean carpet stairs by hand without a machine?',
      answer:
        'Yes. A vacuum attachment, soft brush, microfibre cloths and a suitable cleaner are enough for light dirt and small stains.',
    },
    {
      question: 'How do I remove stubborn stains from stair carpet?',
      answer:
        "Test your product on a hidden area, blot gently and don't scrub. If the stain remains, get professional advice.",
    },
    {
      question: 'Can too much water damage the stair carpet?',
      answer:
        'Yes. Excess moisture slows drying and can affect the backing or underlay, so use only a little and dry the stairs properly.',
    },
  ],
};

// Article body (everything between the featured image and the FAQ section).
export const Body = () => (
  <>
    <p>
      Carpeted stairs take more wear than any other part of the home. Shoes, socks and paws carry dust and mud onto narrow
      treads, and the edges and corners are hard to reach with a standard vacuum. Knowing how to clean carpet stairs
      properly keeps them looking fresh and stops dirt from working into the fibres.
    </p>
    <p>
      In this guide, Five Star Carpet Cleaning explains how to clean stair carpet by hand, how to do it without a machine,
      how to remove dirt from stair carpet and how to treat stains.
    </p>

    <h2>Why Do Carpet Stairs Get Dirty So Quickly?</h2>
    <p>
      Stairs are walked on every day, and dirt collects in the same places: the centre of each tread, the front edge and the
      corners where the step meets the riser. Muddy shoes, pet hair, dust and food or drink spills all add up. Left alone,
      the carpet turns dull and grey along the main walking line.
    </p>

    <h2>How to Clean Carpet Stairs: Step by Step</h2>
    <p>
      You can clean the stair carpet by hand without a machine. You will need a vacuum with a hose or crevice attachment, a
      soft brush, two or three clean white microfibre cloths and a carpet-safe cleaner. A few drops of clear washing-up
      liquid in a bowl of lukewarm water also works for light marks on most synthetic carpets. Check the manufacturer&apos;s
      care label first, especially for wool.
    </p>
    <p>
      <strong>1. Vacuum every step.</strong> Start at the top and work down, one step at a time. Use the attachment on the
      front edge, the corners, the sides by the banister and the join between tread and riser. Go slowly, because most of
      the dirt sits in these areas.
    </p>
    <p>
      <strong>2. Test your cleaner.</strong> Dab a small amount on a hidden spot, such as the side edge of the bottom step,
      and wait a few minutes. If the colour stays put, carry on.
    </p>
    <p>
      <strong>3. Clean gently.</strong> Dampen a cloth with the solution, wring it out well and blot the marked area. Work
      on one step at a time and use as little moisture as possible. Loosen surface dirt with the soft brush, but
      don&apos;t scrub hard, as this damages fibres and spreads the mark.
    </p>
    <p>
      <strong>4. Remove residue.</strong> Go over the area with a cloth dampened with clean water. Leftover soap attracts
      fresh dirt.
    </p>
    <p>
      <strong>5. Dry fully.</strong> Open a window or use a fan, and keep the stairs clear until they are completely dry.
      Damp carpet is slippery and picks up dirt quickly.
    </p>
    <p>This is enough for light dirt and fresh spills. It won&apos;t lift deeply embedded dirt from heavily used stairs.</p>

    <h2>How to Remove Dirt from Stair Carpet</h2>
    <ul>
      <Item label="Vacuum the walking line often.">The centre of each tread wears fastest.</Item>
      <Item label="Don't skip the front edges.">Dust and grit collect on every nosing.</Item>
      <Item label="Stop dirt at the door.">A good doormat and a shoes-off rule make a big difference.</Item>
      <Item label="Act early.">Dirt is far easier to remove before it is ground into the pile.</Item>
    </ul>

    <h2>How to Remove Stains from Stair Carpet</h2>
    <p>
      The right method depends on the stain and the carpet material. In every case, blot rather than rub, and work from the
      outside of the mark towards the centre.
    </p>
    <ul>
      <Item label="Fresh spills:">
        Blot with a clean, dry cloth until no more liquid lifts, then treat with your tested solution.
      </Item>
      <Item label="Mud:">Let it dry, vacuum up the loose soil, then treat what remains.</Item>
      <Item label="Food:">Lift off solids with a spoon, then blot the mark.</Item>
      <Item label="Pet accidents:">
        Blot straight away and use a cleaner made for pet stains. Smells that return usually mean the urine has soaked
        deeper, and our <A href="/services/stain-removal/">pet stain and odour removal service</A> can help.
      </Item>
      <Item label="Old stains:">
        Don&apos;t scrub the same spot or layer different products, as this can set the stain or damage the fibres. If it
        doesn&apos;t respond to gentle treatment, ask a professional.
      </Item>
    </ul>

    <h2>How to Keep Carpet Stairs Clean</h2>
    <ul>
      <li>Vacuum regularly, and more often in busy households with pets or children.</li>
      <li>Ask family and visitors to remove outdoor shoes.</li>
      <li>Clean spills as soon as they happen.</li>
      <li>Wipe pets&apos; paws after walks.</li>
      <li>Use as little water as possible, because moisture that reaches the backing or underlay slows drying.</li>
    </ul>

    <h2>Common Carpet Stair Cleaning Mistakes</h2>
    <ul>
      <li>Scrubbing too hard</li>
      <li>Using too much water or too much detergent</li>
      <li>Mixing different cleaning products</li>
      <li>Skipping the patch test</li>
      <li>Walking on damp stairs</li>
      <li>Ignoring small stains until they set</li>
    </ul>

    <h2>When to Call a Professional</h2>
    <p>
      DIY cleaning keeps stairs tidy between deeper cleans. Consider professional help when the carpet looks dull despite
      regular vacuuming, dirt stays trapped in the fibres, stains won&apos;t shift or smells remain.
    </p>
    <p>
      Five Star Carpet Cleaning cleans stair carpets for homes across London. We inspect the carpet, test colours and choose
      a suitable method, using professional hot water extraction on suitable carpets, then explain drying time and
      aftercare. Learn more about our <A href="/services/carpet-cleaning/">professional carpet cleaning service</A>.
    </p>
  </>
);

// Rendered after the FAQ section.
export const Conclusion = () => (
  <>
    <h2>Get a Free Quote for Stair Carpet Cleaning</h2>
    <p>
      Stair carpets looking dirty, dull or stained? Contact Five Star Carpet Cleaning for a free, no-obligation quote.
    </p>
    <p className="break-words">
      <strong>Phone:</strong>{' '}
      <a href="tel:+447871062227" className={inlineLinkClass.light}>
        +44 7871 062227
      </a>
      <br />
      <strong>Email:</strong>{' '}
      <a href="mailto:fivestarservicesltduk@gmail.com" className={inlineLinkClass.light}>
        fivestarservicesltduk@gmail.com
      </a>
      <br />
      Or visit our <A href="/contact/">Contact page</A>.
    </p>
    <p>
      See what our customers say:{' '}
      <a
        href="https://share.google/FDQjhGpQsigBA0Nmm"
        target="_blank"
        rel="noopener noreferrer"
        className={inlineLinkClass.light}
      >
        Read our Google reviews
      </a>
      .
    </p>

    <h2>Conclusion</h2>
    <p>
      Regular vacuuming, careful blotting and a little patience are the basics of how to clean carpet stairs. Avoid too much
      water and hard scrubbing, and call a professional when the dirt is too deep for DIY.
    </p>
  </>
);
