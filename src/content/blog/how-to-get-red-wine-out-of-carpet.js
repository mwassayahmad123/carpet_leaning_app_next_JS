import Link from 'next/link';
import { inlineLinkClass } from '../../components/LinkedText';
import image from './how-to-get-red-wine-out-of-carpet.webp';

const A = ({ href, children }) => (
  <Link href={href} className={inlineLinkClass.light}>
    {children}
  </Link>
);

// Plain anchor for phone and WhatsApp links.
const Ext = ({ href, children }) => (
  <a href={href} className={inlineLinkClass.light}>
    {children}
  </a>
);

export const post = {
  slug: 'how-to-get-red-wine-out-of-carpet',
  title: 'How to Get Red Wine Out of Carpet: Remove Fresh and Dried Stains',
  seoTitle: 'How to Get Red Wine Out of Carpet (Fresh & Dried Stains)',
  metaDescription:
    'Learn how to get red wine out of carpet, from fresh spills to dried stains. Safe steps for wool and synthetic carpets and rugs, plus when to call a pro.',
  excerpt:
    'How to get red wine out of carpet, fresh or dried: quick blotting steps, safe methods for synthetic, wool and delicate fibres and rugs, and mistakes to avoid.',
  datePublished: '2026-12-15',
  image: {
    src: image,
    alt: 'Five Star Carpet Cleaning showing how to remove red wine stains from a beige carpet.',
  },
  cta: {
    title: 'Get Professional Carpet Cleaning Help from Five Star Carpet Cleaning',
    text: 'Worried about damaging your carpet or rug? Send a photo of the stain for a free, no-obligation quote.',
    whatsappText: "Hi, I'd like help with a red wine stain on my carpet.",
  },
  faqs: [
    {
      question: 'How do I remove red wine from the carpet without special products?',
      answer: 'Blot first, then dab with cold water and a few drops of clear washing-up liquid mixed in water.',
    },
    {
      question: 'Can you get red wine out of the carpet after it has dried?',
      answer:
        'Often you can improve it a lot, though results vary with the fibre and the age of the stain. Use the dried stain method above and repeat gently.',
    },
    {
      question: 'What is the best red wine remover from carpet?',
      answer:
        'A carpet-safe remover made for wine or tannin stains and suited to your carpet material. Avoid bleach and patch-test first.',
    },
    {
      question: 'Does the same method work for white wine and rosé?',
      answer:
        'Yes. If you are wondering how to get wine out of carpet when it is white or rosé, the steps are the same. For general advice on how to get wine stains out of carpet, see our guide to removing stains from carpet.',
      link: { text: 'removing stains from carpet', href: '/blog/how-to-remove-stains-from-carpet/' },
    },
    {
      question: 'Can vinegar remove red wine stains from carpet?',
      answer: "It isn't reliable and can affect some dyes and natural fibres. Use a carpet-safe product instead.",
    },
  ],
};

// Article body (everything between the featured image and the FAQ section).
export const Body = () => (
  <>
    <p>
      Red wine on carpet feels like an emergency, but you can often get red wine out of carpet at home if you act quickly
      and stay gentle. This guide explains how to remove red wine stains from carpet, whether the spill is minutes or days
      old, and when to call a professional. No method guarantees complete removal, but the right approach gives you the
      best chance.
    </p>
    <p>
      <strong>Quick answer: how do you get red wine out of carpet?</strong> Blot with a clean white cloth from the outside
      in. Dab with cold water, then a few drops of mild washing-up liquid in cold water (use a wool-safe product on wool).
      Blot, rinse lightly and press dry. Patch-test first, and avoid rubbing, hot water and bleach.
    </p>

    <h2>Why Are Red Wine Stains So Difficult to Remove?</h2>
    <p>
      Why does red wine stain carpet fibres so quickly? Its pigments and tannins cling to fibres and soak into the pile
      within moments. Rubbing pushes the wine deeper, and heat can set the stain.
    </p>

    <h2>What to Do Immediately When Red Wine Spills on Carpet</h2>
    <p>The first few minutes decide how easy getting red wine out of carpet will be.</p>
    <ul>
      <li>
        <strong>Pick up any solids.</strong>
      </li>
      <li>
        <strong>Blot, don&apos;t rub.</strong> Press a clean white cloth onto the spill, working from the outside in.
      </li>
      <li>
        <strong>Switch to a fresh section</strong> until no more wine transfers, so you lift as much red wine off carpet
        fibres as you can.
      </li>
      <li>
        <strong>Dab a little cold water</strong> and blot again.
      </li>
    </ul>

    <h2>How to Get Red Wine Out of Carpet Step by Step</h2>
    <p>
      Here is how to clean red wine from carpet without harsh chemicals. It suits most synthetic carpets. Check the care
      label and patch-test a hidden spot first.
    </p>
    <ol>
      <li>Mix a few drops of clear washing-up liquid into a bowl of cold water. Use one product at a time.</li>
      <li>Dab the stain from the edges inwards, then blot with a dry cloth.</li>
      <li>Repeat gently. Several light rounds beat one hard scrub.</li>
      <li>Rinse lightly with cold water to remove soap residue.</li>
      <li>Press dry with a towel, then let the carpet air-dry fully.</li>
    </ol>

    <h2>How to Get Red Wine Out of Carpet Once Dry</h2>
    <p>
      Dried stains are tougher but not hopeless. Vacuum loose dirt, then lay a cloth dampened with cold water over the
      mark for a few minutes to soften it. Dab on the mild solution or a carpet-safe wine remover, following the label,
      then blot from the outside in, rinse lightly and dry. Repeat if needed. Old stains may lighten a lot without
      vanishing, especially on pale carpet.
    </p>

    <h2>How to Remove Red Wine Stains from Different Carpet Types</h2>
    <p>Always check the care label first.</p>

    <h3>Synthetic Carpets</h3>
    <p>
      Here is how to remove red wine from carpet made of nylon or polyester: use the method above, blot well and avoid
      soaking.
    </p>

    <h3>Wool Carpets</h3>
    <p>
      Wool is delicate. Skip ordinary washing-up liquid, use a wool-safe product with minimal moisture, and blot rather
      than scrub. If a mark remains after one or two attempts, get advice.
    </p>

    <h3>Delicate and Natural Fibre Carpets</h3>
    <p>Sisal, jute, seagrass, silk and viscose can shrink or watermark when wet. Blot only, add no water, and call a professional.</p>

    <h2>How to Get Red Wine Out of a Rug</h2>
    <p>
      Check the care label first, especially for wool, silk or hand-knotted rugs. Here is how to get red wine out of rug
      fibres safely at home: blot immediately, slide a dry cloth underneath to catch wine that soaks through, dab with cold
      water and blot again. Use the mild solution only on hardy synthetic rugs, then dry the rug flat and completely.
    </p>
    <p>
      If you are unsure how to remove red wine from rug fibres that are valuable or delicate, our{' '}
      <A href="/services/rug-cleaning/">professional rug cleaning</A> service checks the fibre and colour before choosing a
      method.
    </p>

    <h2>What Should I Do If My Carpet Has a Stubborn Red Wine Stain?</h2>
    <p>
      Don&apos;t escalate to stronger chemicals. Here are safe ways to get red wine out of carpet when the first attempt
      fails: repeat the gentle method in light layers, use a carpet-safe wine or tannin remover exactly as the label says,
      and keep the carpet damp, not wet. Stop if the carpet&apos;s own dye shows on your cloth.
    </p>
    <p>
      Home remedies aren&apos;t dependable. Baking soda and salt can leave residue, vinegar may affect dyes and wool, and
      hydrogen peroxide can lighten colour. If the mark remains, it may need{' '}
      <A href="/services/stain-removal/">specialist stain removal</A>.
    </p>

    <h2>Common Mistakes to Avoid When Cleaning Red Wine Stains</h2>
    <p>
      Rubbing, using hot water or steam, using bleach, mixing cleaning products, soaking the carpet and skipping the patch
      test are the mistakes that most often make a stain worse.
    </p>

    <h2>When to Call a Professional Carpet Cleaner</h2>
    <p>
      Consider professional <A href="/services/carpet-cleaning/">carpet cleaning</A> if the stain is old, large or already
      treated several times, if you have wool, silk or antique carpet, or if a mark or sticky residue remains. We inspect
      the fibre, test colours and tell you honestly what result to expect. If wine also hit a sofa, our{' '}
      <A href="/services/upholstery-sofa-cleaning/">upholstery and sofa cleaning</A> can help.
    </p>

    <h2>Different Ways to Ask the Same Question</h2>
    <p>
      People phrase this problem in many ways, such as &quot;how to red wine out of carpet&quot;, &quot;how to get out red
      wine out of carpet&quot;, &quot;how to remove red wine carpet&quot; or &quot;how to get red wine stain out of
      carpet&quot;. The answer is the same: blot immediately, use cold water and a mild solution, test first and repeat
      gently.
    </p>
  </>
);

// Rendered after the FAQ section.
export const Conclusion = () => (
  <>
    <h2>Get Professional Carpet Cleaning Help from Five Star Carpet Cleaning</h2>
    <p>Worried about damaging your carpet or rug? Send a photo of the stain for a free, no-obligation quote.</p>
    <p>
      <strong>
        Call <Ext href="tel:+447871062227">+44 7871 062227</Ext>
      </strong>{' '}
      · <Ext href="https://wa.me/447871062227">WhatsApp us</Ext> · <A href="/contact/">Get a free quote</A>
    </p>

    <h2>Conclusion</h2>
    <p>
      Act fast, blot gently, use cold water and a mild solution, and test any product first. Avoid rubbing, heat and harsh
      chemicals. Older stains need patience and may not lift completely, so{' '}
      <A href="/contact/">contact Five Star Carpet Cleaning</A> if your stain is stubborn or your carpet is delicate.
    </p>
  </>
);
