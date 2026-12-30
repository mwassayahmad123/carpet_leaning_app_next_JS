import Link from 'next/link';
import { inlineLinkClass } from '../../components/LinkedText';
import image from './how-to-clean-a-mattress-and-remove-odours.webp';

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
  slug: 'how-to-clean-a-mattress-and-remove-odours',
  title: 'How to Clean a Mattress and Remove Odours: A Complete Guide',
  seoTitle: 'How to Clean a Mattress and Remove Odours',
  metaDescription:
    'Learn how to clean a mattress, remove stains and get rid of mattress smell at home. Plus when to book professional mattress cleaning in London.',
  excerpt:
    'How to clean a mattress step by step, remove stains and odours, how often to clean it and when to book professional mattress cleaning in London.',
  datePublished: '2026-12-30',
  image: {
    src: image,
    alt: 'Person vacuuming a mattress with an upholstery attachment before a deep clean',
  },
  cta: {
    title: 'Ready to Book?',
    text: 'Call or WhatsApp us for a free quote on professional mattress cleaning in London.',
    whatsappText: "Hi, I'd like a quote for mattress cleaning.",
  },
  faqs: [
    {
      question: 'How do I get rid of a smell in my mattress?',
      answer:
        'Vacuum the surface, sprinkle bicarbonate of soda over it, leave it for several hours, then vacuum it off. Air the mattress until fully dry. For urine or pet smells, use an enzyme cleaner first.',
    },
    {
      question: 'Can I use white vinegar on my mattress?',
      answer:
        'Yes, in moderation. A diluted solution of one part white vinegar to one part water can help with odours and some stains. Spot-test first and let it dry fully.',
    },
    {
      question: 'How long does a mattress take to dry after cleaning?',
      answer: 'Allow several hours in a warm, ventilated room. Never sleep on a mattress until it is completely dry.',
    },
    {
      question: 'Is it safe to steam clean a mattress?',
      answer:
        'Professional extraction is safe when done correctly. DIY steam cleaning risks leaving too much moisture behind, so leave it to a professional if in doubt.',
    },
    {
      question: 'When should I replace my mattress?',
      answer:
        'Most mattresses last seven to ten years. If yours sags or keeps smelling after cleaning, it may be time for a new one.',
    },
  ],
};

// Article body (everything between the featured image and the FAQ section).
export const Body = () => (
  <>
    <p>
      We spend around a third of our lives in bed, yet the mattress is one of the most overlooked items in the home. Sweat,
      skin cells, spills and humidity slowly build up inside the fabric and foam, leading to stains, stale smells and a less
      hygienic place to sleep.
    </p>
    <p>
      The good news is that you can clean a mattress at home with a few simple products. In this guide, our London cleaning
      team explains how to clean a mattress properly, remove stains, get rid of odours and keep it fresh for longer.
    </p>

    <h2>Why Mattresses Start to Smell</h2>
    <p>Most mattress odours come from a handful of causes:</p>
    <ul>
      <Item label="Sweat and body oils">soak into the top layers every night</Item>
      <Item label="Moisture and humidity">lead to a musty smell, especially in London homes with limited airflow</Item>
      <Item label="Spills and accidents">from drinks, food, children or pets</Item>
      <Item label="Dust mites and dead skin cells">build up over months and years</Item>
    </ul>
    <p>
      Knowing the cause helps you pick the right method. A musty smell needs thorough drying and airing, while urine or
      sweat needs an enzyme or odour-neutralising treatment.
    </p>

    <h2>What You Will Need</h2>
    <ul>
      <li>Vacuum cleaner with an upholstery attachment</li>
      <li>Bicarbonate of soda</li>
      <li>White vinegar and a spray bottle</li>
      <li>Mild washing-up liquid</li>
      <li>Clean white cloths</li>
      <li>Enzyme cleaner for urine and other organic stains</li>
      <li>Fresh bedding</li>
    </ul>

    <h2>How to Clean a Mattress: Step by Step</h2>

    <h3>Step 1: Strip the Bed</h3>
    <p>
      Remove all bedding and the mattress protector, and wash everything on the hottest setting the care labels allow. Check
      the mattress for stains or damp patches so you know where to focus.
    </p>

    <h3>Step 2: Vacuum the Whole Mattress</h3>
    <p>
      Use the upholstery attachment on the top, sides and seams. Work slowly, paying close attention to stitching and
      tufting where dust collects. This removes dust mites and loose debris before you add any moisture.
    </p>

    <h3>Step 3: Treat Stains First</h3>
    <p>
      Tackle stains before deodorising. Mix a little washing-up liquid with cold water, dab the stain with a clean cloth
      (never rub), then blot with a cloth dampened with plain water. Use as little liquid as possible, because a damp
      mattress can develop mould.
    </p>

    <h3>Step 4: Deodorise with Bicarbonate of Soda</h3>
    <p>
      This is the simplest way to clean a mattress with bicarbonate of soda. Sprinkle an even layer over the whole surface
      once it is dry, then leave it for at least 30 minutes. For stronger smells, leave it for several hours with the
      windows open.
    </p>

    <h3>Step 5: Vacuum It Off</h3>
    <p>Go over the surface in overlapping lines until all the bicarbonate of soda is gone.</p>

    <h3>Step 6: Air and Dry Completely</h3>
    <p>
      Leave the mattress uncovered in a well-ventilated room for a few hours. Never put bedding back on a mattress that is
      still damp. A fan or dehumidifier speeds things up.
    </p>

    <h2>How to Deep Clean a Mattress</h2>
    <p>
      A light clean is fine for monthly upkeep, but you should deep clean a mattress once or twice a year. Repeat the steps
      above, then lightly mist the surface with a mix of one part white vinegar to one part water and let it dry fully. Flip
      or rotate the mattress at the same time, so both sides wear evenly and air out.
    </p>
    <p>
      Always check the manufacturer&apos;s care label first, especially for memory foam, latex or pocket-sprung mattresses.
      Avoid DIY steam cleaning, because too much heat and moisture can damage the material.
    </p>

    <h2>Mattress Stain Removal: Common Stains</h2>
    <ul>
      <Item label="Sweat and general marks:">
        use the washing-up liquid method in Step 3, followed by bicarbonate of soda
      </Item>
      <Item label="Blood:">use cold water only, as hot water sets the stain. Dab gently and repeat until it lifts</Item>
      <Item label="Tea, coffee and wine:">
        blot first, then dab with equal parts white vinegar and cold water. For more on spills, see our guide to{' '}
        <A href="/blog/how-to-get-red-wine-out-of-carpet/">removing red wine from carpet</A>, as the same blotting rules
        apply
      </Item>
    </ul>

    <h3>How to Remove Urine from a Mattress</h3>
    <p>
      Blot up as much liquid as you can with a clean cloth. Apply an enzyme cleaner and leave it to work as directed,
      because enzymes break down the compounds that cause the smell. Blot again, then cover with bicarbonate of soda to
      absorb the remaining odour and vacuum once dry. Avoid ammonia-based products, which can attract pets back to the same
      spot.
    </p>

    <h2>How to Get Rid of Mattress Smell</h2>
    <p>If you are wondering how to remove odours from a mattress, match the method to the smell:</p>
    <ul>
      <Item label="Musty or damp:">
        vacuum, apply bicarbonate of soda and air the mattress for as long as possible. If you see black or green mould
        spots, call a professional
      </Item>
      <Item label="Sweat:">
        treat with washing-up liquid, then bicarbonate of soda, and use a washable mattress protector from now on
      </Item>
      <Item label="Pets:">use an enzyme cleaner rather than a fragrance, which only masks the smell</Item>
      <Item label="Smoke or cooking:">deodorise overnight with the windows open and repeat if needed</Item>
    </ul>

    <h2>How Often Should You Clean a Mattress?</h2>
    <p>As a general guide:</p>
    <ul>
      <Item label="Vacuum:">every month</Item>
      <Item label="Deodorise with bicarbonate of soda:">every three to six months</Item>
      <Item label="Rotate or flip:">every three to six months</Item>
      <Item label="Wash the mattress protector:">every one to two months</Item>
      <Item label="Deep clean:">once or twice a year</Item>
    </ul>
    <p>Clean more often if you have pets, children or allergies.</p>

    <h2>Tips to Keep Your Mattress Fresh</h2>
    <ul>
      <li>Use a breathable, washable mattress protector</li>
      <li>Wash your bedding weekly</li>
      <li>Air the bed for 15 to 20 minutes each morning before making it</li>
      <li>Keep the bedroom ventilated to reduce humidity</li>
      <li>Avoid eating and drinking in bed</li>
      <li>Clean up spills straight away</li>
    </ul>

    <h2>Professional Mattress Cleaning London</h2>
    <p>Home methods work well for light cleaning, but some jobs need professional help:</p>
    <ul>
      <li>Old or deep-set stains that will not lift</li>
      <li>Odours that keep coming back</li>
      <li>Visible mould or mildew</li>
      <li>Allergy or asthma concerns</li>
      <li>Heavy pet or urine contamination</li>
      <li>End-of-tenancy cleans</li>
    </ul>
    <p>
      Professional equipment removes dirt, allergens and moisture from deep inside the mattress without soaking it, and it
      dries far faster than DIY methods.
    </p>
    <p>
      Looking for <strong>mattress cleaning near me</strong> or <strong>professional mattress cleaning London</strong>? Five
      Star Carpet Cleaning covers London with eco-friendly, fabric-safe methods. We also clean carpets, sofas and
      upholstery, so you can refresh your whole home in one visit. Running a business? Our tips for{' '}
      <A href="/blog/how-to-keep-office-carpets-clean-in-high-traffic-areas/">
        keeping office carpets clean in high-traffic areas
      </A>{' '}
      may help too.
    </p>
    <p>
      <strong>Ready to book?</strong> Call{' '}
      <a href="tel:+447871062227" className={inlineLinkClass.light}>
        +44 7871 062227
      </a>{' '}
      or <A href="/contact/">contact our London team</A> for a free quote. You can also see what our customers say about us
      in the <A href="/#reviews">reviews section on our website</A>.
    </p>
  </>
);

// Rendered after the FAQ section.
export const Conclusion = () => (
  <>
    <h2>Final Thoughts</h2>
    <p>
      A clean mattress means a fresher bedroom and a better night&apos;s sleep. With regular vacuuming, prompt stain
      treatment and a little bicarbonate of soda, you can keep odours under control and extend the life of your bed. When a
      stain or smell proves stubborn, <A href="/">Five Star Carpet Cleaning</A> is just a call away.
    </p>
  </>
);
