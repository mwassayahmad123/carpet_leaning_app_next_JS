import Link from 'next/link';
import { inlineLinkClass } from '../../components/LinkedText';
import image from './new-year-deep-clean-checklist.webp';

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
  slug: 'new-year-deep-clean-checklist',
  title: 'New Year Deep Clean: A Room-by-Room Checklist for London Homes',
  seoTitle: 'New Year Deep Clean Checklist: Room by Room for London Homes',
  metaDescription:
    'Start 2027 fresh with our New Year deep clean checklist: room-by-room steps, Christmas stain tips and when to book carpet cleaning in London.',
  excerpt:
    'A room-by-room New Year deep clean checklist for London homes, with Christmas stain tips, mattress cleaning advice and when to book a professional clean.',
  datePublished: '2026-12-24',
  image: {
    src: image,
    alt: 'New Year deep clean checklist for a London living room with freshly cleaned carpet',
  },
  cta: {
    title: 'Start 2027 With Fresh, Clean Carpets',
    text: 'Call or WhatsApp us for a free quote on carpet, sofa, rug, mattress and curtain cleaning.',
    whatsappText: "Hi, I'd like a quote for a New Year deep clean.",
  },
  faqs: [
    {
      question: 'What should be on a New Year deep clean checklist?',
      answer:
        'A good new year deep clean checklist covers every room from top to bottom: dusting high surfaces, cleaning inside appliances, washing all bedding, refreshing mattresses, vacuuming under furniture and treating carpet and upholstery stains left over from Christmas. Work through one room at a time so nothing is missed.',
    },
    {
      question: 'How long does a full deep clean of a home take?',
      answer:
        'For a typical two or three bedroom London home, a thorough deep clean takes one to two full days for one person. Splitting it into one room per evening over a week makes it far more manageable.',
    },
    {
      question: 'How do I get Christmas stains out of my carpet?',
      answer:
        'Blot the stain with a clean white cloth, working from the outside in, and never rub. Most food and drink stains lift with a little washing-up liquid in warm water. Candle wax can be removed with brown paper and a warm iron. For stains that keep coming back, professional carpet cleaning is the most reliable fix.',
    },
    {
      question: 'How often should I deep clean my mattress?',
      answer:
        'Vacuum and air your mattress every one to three months, and deep clean it at least twice a year. A professional mattress clean once a year is recommended if anyone in your home has allergies or asthma.',
    },
    {
      question: 'Is professional carpet cleaning worth it after Christmas?',
      answer:
        'Yes, especially after heavy foot traffic and food or drink spills. Hot water extraction removes dirt and residue from deep in the fibres that a household vacuum cannot reach, which helps your carpet look better and last longer.',
    },
    {
      question: 'Do you cover my area of London?',
      answer:
        'Five Star Carpet Cleaning is based in East London and covers North, South, West and Central London as well as Greater London. Get in touch for a free, no-obligation quote.',
    },
  ],
};

// Article body (everything between the featured image and the FAQ section).
export const Body = () => (
  <>
    <p>
      The decorations are back in the loft, the last of the leftovers have gone, and your home is probably showing the signs
      of a busy festive season. Glitter in the carpet, gravy on the sofa, pine needles in every corner. January is the
      perfect time to reset, and this <strong>new year deep clean checklist</strong> walks you through every room so
      nothing gets missed.
    </p>
    <p>
      We are Five Star Carpet Cleaning, based in East London and working across London and Greater London. We have written
      this guide for real London homes: flats with tight storage, Victorian terraces with original fireplaces, and busy
      family houses where the carpet takes the brunt of everything. Work through it over a weekend, or spread it across the
      first two weeks of January.
    </p>

    <h2>Why a New Year Deep Clean Matters for London Homes</h2>
    <p>
      A regular tidy keeps things looking presentable. A deep clean gets into the places you skip week to week: under
      furniture, inside appliances, behind radiators and deep in carpet fibres.
    </p>
    <p>It matters more in January for three reasons:</p>
    <ul>
      <Item label="Christmas leaves a mess behind.">
        Food, drink, candle wax and extra guests mean more spills and heavier foot traffic than any other time of year.
      </Item>
      <Item label="London winters keep windows shut.">
        Less ventilation means dust, damp and cooking smells linger, and condensation can lead to mould on windowsills and
        in bathrooms.
      </Item>
      <Item label="Wet streets come indoors.">
        Rain, mud and road grime are tracked onto hallway and living room carpets every day from November to March.
      </Item>
    </ul>
    <p>
      Starting the year with a proper clean also makes the rest of the year easier. Once everything is reset, keeping on top
      of it takes far less effort.
    </p>

    <h2>Before You Start: Your After Christmas Cleaning Kit</h2>
    <p>
      Getting organised first saves time. Before you begin your <strong>after Christmas cleaning</strong>, gather:
    </p>
    <ul>
      <li>A vacuum with a crevice tool and upholstery attachment</li>
      <li>Microfibre cloths (several, so you are not spreading dirt from room to room)</li>
      <li>A mild washing-up liquid, white vinegar and bicarbonate of soda</li>
      <li>A soft-bristled brush and an old toothbrush for grout and tight corners</li>
      <li>Rubber gloves, bin bags and a box for items to donate</li>
      <li>Clean white cloths for blotting carpet stains (coloured cloths can transfer dye)</li>
    </ul>
    <p>
      For stubborn marks, our guide to the <A href="/blog/best-carpet-cleaning-products/">best carpet cleaning products</A>{' '}
      explains what is worth buying and what to avoid.
    </p>
    <p>
      One golden rule: <strong>always work from top to bottom</strong>. Dust shelves and light fittings before you vacuum, so
      nothing falls onto a floor you have already cleaned.
    </p>

    <h2>The Room-by-Room Deep Cleaning Checklist</h2>
    <p>
      This <strong>deep cleaning checklist room by room</strong> starts with the rooms that took the most punishment over
      Christmas. Tick off each task as you go.
    </p>

    <h3>Living Room</h3>
    <p>The living room usually bears the heaviest load over the holidays, so give it the most time.</p>
    <ul>
      <li>Remove any remaining decorations, hooks and tape residue from walls</li>
      <li>Dust ceiling corners, light fittings, picture frames and the tops of door frames</li>
      <li>Wipe down skirting boards, light switches and the TV remote</li>
      <li>Vacuum sofa cushions, then lift them and vacuum the base and down the sides</li>
      <li>Spot-clean marks on fabric sofas and armchairs</li>
      <li>Move furniture and vacuum underneath, especially where the Christmas tree stood</li>
      <li>Vacuum the carpet slowly in two directions to lift embedded dirt and pine needles</li>
      <li>Treat any visible stains (see the Christmas stains section below)</li>
      <li>Wash cushion covers and throws if the care labels allow it</li>
    </ul>
    <p>
      If your sofa still looks tired after vacuuming, a{' '}
      <A href="/blog/professional-sofa-cleaning-london/">professional sofa cleaning</A> service can lift ground-in dirt and
      food marks that home methods cannot reach.
    </p>

    <h3>Kitchen</h3>
    <ul>
      <li>Empty the fridge, throw out anything past its date and wipe every shelf and drawer</li>
      <li>Degrease the oven, hob and extractor fan filter</li>
      <li>Descale the kettle and clean inside the microwave</li>
      <li>Wipe cupboard doors, handles and the tops of wall units</li>
      <li>Clean the sink, taps and the area behind them</li>
      <li>Pull out the bin and clean the floor underneath</li>
      <li>Mop the floor last, working towards the door</li>
    </ul>
    <p>
      Grease from roast dinners often travels further than you think. If any has reached a rug or dining room carpet,
      follow our steps on <A href="/blog/how-to-remove-grease-stains-from-carpet/">how to remove grease stains from carpet</A>.
    </p>

    <h3>Dining Room</h3>
    <ul>
      <li>Wash table linen and wipe down placemats</li>
      <li>Clean dining chairs, including the legs and under the seats</li>
      <li>Polish the table and check for heat marks</li>
      <li>Vacuum under the table, where crumbs and spills collect</li>
      <li>Check the carpet or rug under the table for food and drink stains</li>
    </ul>

    <h3>Bedrooms</h3>
    <p>Bedrooms are easy to overlook because guests rarely see them, but this is where you spend a third of your life.</p>
    <ul>
      <li>Strip the bed and wash all bedding, including the mattress protector</li>
      <li>Wash or replace pillows if they have lost their shape</li>
      <li>Vacuum and refresh the mattress (see our mattress tips below)</li>
      <li>Dust the headboard, bedside tables and the top of the wardrobe</li>
      <li>Declutter wardrobes and drawers, and bag up clothes to donate</li>
      <li>Vacuum under the bed and along the edges of the carpet</li>
      <li>Take down curtains or vacuum them in place with the upholstery tool</li>
    </ul>
    <p>
      Heavy winter curtains trap dust and absorb condensation. If yours have not been cleaned in a year or more, consider{' '}
      <A href="/services/curtain-cleaning/">curtain cleaning</A> done in your home, which saves taking them down.
    </p>

    <h3>Bathroom</h3>
    <ul>
      <li>Spray and wipe the shower screen, tiles and bath</li>
      <li>Scrub grout with a toothbrush and check for mould</li>
      <li>Descale taps and the shower head with white vinegar</li>
      <li>Clean the toilet, including behind it and around the base</li>
      <li>Wash bath mats and replace tired towels</li>
      <li>Wipe the extractor fan cover and open a window after showers</li>
    </ul>
    <p>
      Condensation is a common problem in London bathrooms over winter. Keeping the extractor running and the room aired
      will help prevent mould coming back.
    </p>

    <h3>Hallway and Stairs</h3>
    <p>
      Your hallway carpet takes more foot traffic than any other part of the home, and in winter it collects mud, rainwater
      and grit from the pavement.
    </p>
    <ul>
      <li>Shake out or wash doormats</li>
      <li>Wipe the front door, letterbox and handrails</li>
      <li>Vacuum stairs with the crevice tool, paying attention to the back of each step</li>
      <li>Treat any mud marks once they are completely dry</li>
      <li>Add a second mat inside the door to catch more dirt over the rest of winter</li>
    </ul>
    <p>
      Our guide on <A href="/blog/how-to-remove-mud-stains-from-carpet/">how to remove mud stains from carpet</A> explains why
      you should let mud dry before you touch it.
    </p>

    <h3>Home Office or Spare Room</h3>
    <ul>
      <li>Dust the desk, monitor and keyboard</li>
      <li>Sort paperwork and shred what you no longer need</li>
      <li>Vacuum under the desk, where chair wheels wear down the carpet</li>
      <li>If the spare room hosted guests, wash all bedding and check the mattress</li>
    </ul>

    <h2>How to Remove Christmas Stains from Carpet</h2>
    <p>
      Knowing <strong>how to remove Christmas stains from carpet</strong> is half the battle in January. Most festive stains
      respond well if you treat them correctly. The basics are the same for nearly all of them:
    </p>
    <ul>
      <li>Blot, never rub. Rubbing spreads the stain and damages carpet fibres.</li>
      <li>Work from the outside of the stain towards the centre.</li>
      <li>Test any cleaning solution on a hidden area first.</li>
      <li>Use as little liquid as possible so the stain does not wick back up.</li>
    </ul>
    <p>Common festive stains and where to find detailed help:</p>
    <ul>
      <Item label="Red wine and mulled wine:">
        our step-by-step guide on <A href="/blog/how-to-get-red-wine-out-of-carpet/">how to get red wine out of carpet</A>{' '}
        covers fresh and dried stains.
      </Item>
      <Item label="Coffee and hot chocolate:">
        see <A href="/blog/how-to-remove-coffee-stains-from-carpet/">how to remove coffee stains from carpet</A>.
      </Item>
      <Item label="Candle wax:">
        let it harden, scrape off what you can, then place brown paper over it and press with a warm iron to draw the wax
        out.
      </Item>
      <Item label="Gravy and cooking oil:">
        blot away the excess and use washing-up liquid diluted in warm water to break down the fat.
      </Item>
      <Item label="Stains you missed in December:">
        older marks need a different approach, explained in{' '}
        <A href="/blog/how-to-remove-old-stains-from-carpet/">how to remove old stains from carpet</A>.
      </Item>
    </ul>
    <p>
      If you have a dog or cat, the extra visitors and changes in routine over Christmas can lead to accidents. Pet stains
      need an enzyme cleaner to remove the odour fully, and our{' '}
      <A href="/services/stain-removal/">pet stain and odour removal</A> service deals with the smells that keep coming back.
    </p>

    <h2>Mattress Deep Cleaning Tips</h2>
    <p>
      Most people never clean their mattress, yet it collects sweat, skin cells and dust mites every night. These{' '}
      <strong>mattress deep cleaning tips</strong> will freshen it up in an afternoon:
    </p>
    <ul>
      <li>Strip all bedding and wash it at the hottest temperature the labels allow.</li>
      <li>Vacuum the whole mattress slowly using the upholstery attachment, including the seams and sides.</li>
      <li>Spot-clean any marks with a cloth dampened in cool water and a small amount of mild detergent. Do not soak the mattress.</li>
      <li>Sprinkle bicarbonate of soda over the surface and leave it for several hours to absorb odours.</li>
      <li>Vacuum the bicarbonate of soda away thoroughly.</li>
      <li>Open the window and let the mattress air before you remake the bed.</li>
      <li>Rotate it head to foot so it wears evenly.</li>
    </ul>
    <p>
      For allergy sufferers or older stains, professional <A href="/services/mattress-cleaning/">mattress cleaning</A>{' '}
      removes far more dust mites and allergens than vacuuming alone.
    </p>

    <h2>How to Deep Clean Your Home for the New Year Without Burning Out</h2>
    <p>
      If you are wondering <strong>how to deep clean your home for the new year</strong> without losing a whole week to it,
      these habits help:
    </p>
    <ul>
      <Item label="Plan one zone a day.">Tackle a room each evening for a week instead of everything at once.</Item>
      <Item label="Declutter before you clean.">There is no point cleaning around things you are going to throw away.</Item>
      <Item label="Get the household involved.">Give everyone a room or a task from the checklist.</Item>
      <Item label="Focus your effort.">
        Do the jobs only you can do, and leave the heavy work, such as hot water extraction on carpets, to professionals.
      </Item>
      <Item label="Set a maintenance routine.">
        Regular vacuuming keeps carpets in good condition for longer. Our guide on{' '}
        <A href="/blog/how-often-should-you-vacuum-carpet/">how often you should vacuum carpet</A> gives a simple schedule.
      </Item>
    </ul>

    <h2>When to Book Carpet Cleaning London Experts for a Deep Clean</h2>
    <p>
      A home deep clean will make a real difference, but some jobs need specialist equipment. Consider{' '}
      <strong>professional deep cleaning in London</strong> when:
    </p>
    <ul>
      <li>Carpets still look dull or flat after a thorough vacuum</li>
      <li>Stains keep reappearing after you have treated them</li>
      <li>There are lingering odours from pets, food or damp</li>
      <li>Someone in the house has asthma or allergies</li>
      <li>Your sofa, rugs or mattress have not had a professional clean in over a year</li>
      <li>You are moving out at the end of a tenancy and need the deposit back</li>
    </ul>
    <p>
      Professional carpet cleaning London homes can rely on uses hot water extraction to rinse out dirt from the base of the
      fibres, not just the surface. You can read about the differences between approaches in our guide to{' '}
      <A href="/blog/carpet-cleaning-methods/">carpet cleaning methods</A>, and find out{' '}
      <A href="/blog/how-often-should-you-get-carpets-professionally-cleaned/">
        how often you should get carpets professionally cleaned
      </A>
      .
    </p>
    <p>
      Our team also cleans <A href="/services/rug-cleaning/">rugs</A> and{' '}
      <A href="/services/upholstery-sofa-cleaning/">upholstery and sofas</A>, so you can have your carpets, furniture and
      soft furnishings done in a single visit.
    </p>

    <h2>Your Room by Room Deep Cleaning Checklist UK Summary</h2>
    <p>
      Here is the short version of this <strong>room by room deep cleaning checklist UK</strong> to print or save to your
      phone:
    </p>
    <ul>
      <Item label="Living room:">dust high to low, vacuum under furniture, clean the sofa, treat carpet stains</Item>
      <Item label="Kitchen:">clear the fridge, degrease the oven and hob, descale, mop last</Item>
      <Item label="Dining room:">wash linen, clean chairs, check under the table for stains</Item>
      <Item label="Bedrooms:">wash all bedding, refresh the mattress, declutter, vacuum under the bed</Item>
      <Item label="Bathroom:">scrub grout, descale, tackle mould, improve ventilation</Item>
      <Item label="Hallway and stairs:">wash mats, vacuum stairs, treat dried mud</Item>
      <Item label="Home office:">dust electronics, sort paperwork, vacuum under the desk</Item>
    </ul>
    <p>
      Keep your home looking fresh all year with our <A href="/blog/carpet-care-guide/">carpet care guide</A>, and if you
      missed it, catch up on our{' '}
      <A href="/blog/winter-christmas-carpet-care-london/">winter and Christmas carpet care tips</A>.
    </p>
  </>
);

// Rendered after the FAQ section.
export const Conclusion = () => (
  <>
    <h2>Start 2027 With Fresh, Clean Carpets</h2>
    <p>
      Your checklist will get your home looking its best, and we can take care of the deep cleaning you cannot do yourself.
      Five Star Carpet Cleaning is a trusted name for <A href="/services/carpet-cleaning/">carpet cleaning London</A>{' '}
      families choose, plus sofa, rug, mattress and curtain cleaning, with over 10 years of experience and a 5-star customer
      rating.
    </p>
    <p>We work seven days a week, from 8am to 8pm, so you can book a time that suits you.</p>
    <p>
      <A href="/contact/">Get your free quote today</A> or call us on{' '}
      <a href="tel:+447871062227" className={inlineLinkClass.light}>
        +447871062227
      </a>
      . You can also message us on{' '}
      <a href="https://wa.me/447871062227" className={inlineLinkClass.light}>
        WhatsApp
      </a>
      .
    </p>
  </>
);
