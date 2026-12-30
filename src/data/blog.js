import * as removeStains from '../content/blog/how-to-remove-stains-from-carpet';
import * as cleanCarpetAtHome from '../content/blog/how-to-clean-carpet-at-home';
import * as removePetStains from '../content/blog/how-to-remove-pet-stains-from-carpet';
import * as redWine from '../content/blog/how-to-get-red-wine-out-of-carpet';
import * as mudStains from '../content/blog/how-to-remove-mud-stains-from-carpet';
import * as oilStains from '../content/blog/how-to-remove-oil-stains-from-carpet';
import * as bloodStains from '../content/blog/how-to-remove-blood-stains-from-carpet';
import * as coffeeStains from '../content/blog/how-to-remove-coffee-stains-from-carpet';
import * as inkStains from '../content/blog/how-to-remove-ink-from-carpet';
import * as oldStains from '../content/blog/how-to-remove-old-stains-from-carpet';
import * as carpetCare from '../content/blog/carpet-care-guide';
import * as vacuumGuide from '../content/blog/how-often-should-you-vacuum-carpet';
import * as professionalCleaning from '../content/blog/how-often-should-you-get-carpets-professionally-cleaned';
import * as careForCarpet from '../content/blog/how-to-care-for-carpet';
import * as protectCarpet from '../content/blog/how-to-protect-carpet';
import * as bestProducts from '../content/blog/best-carpet-cleaning-products';
import * as dryCarpet from '../content/blog/how-to-dry-carpet-after-cleaning';
import * as cleaningMethods from '../content/blog/carpet-cleaning-methods';
import * as sofaCleaning from '../content/blog/professional-sofa-cleaning-london';
import * as juteRug from '../content/blog/how-to-clean-a-jute-rug';
import * as petsCarpets from '../content/blog/how-to-keep-carpets-clean-with-pets';
import * as greaseStains from '../content/blog/how-to-remove-grease-stains-from-carpet';
import * as christmasStains from '../content/blog/how-to-remove-christmas-stains-from-carpet';
import * as winterClean from '../content/blog/how-to-keep-carpets-clean-in-winter';
import * as mattressClean from '../content/blog/how-to-clean-a-mattress-and-remove-odours';
import * as carpetStairs from '../content/blog/how-to-clean-carpet-stairs';
import * as newYear from '../content/blog/new-year-deep-clean-checklist';
import * as winterCare from '../content/blog/winter-christmas-carpet-care-london';
import * as officeCarpets from '../content/blog/how-to-keep-office-carpets-clean-in-high-traffic-areas';
import * as xmasOffers from '../content/blog/christmas-carpet-cleaning-offers-london';
import * as xmasCare from '../content/blog/christmas-carpet-and-rug-care-ideas';

// Add each new article module here (sorted by date below).
const MODULES = [mattressClean, carpetStairs, newYear, winterClean, christmasStains, winterCare, officeCarpets, redWine, xmasOffers, xmasCare, greaseStains, petsCarpets,juteRug, sofaCleaning,cleaningMethods,dryCarpet,bestProducts,protectCarpet,careForCarpet,professionalCleaning,carpetCare, vacuumGuide, inkStains, oldStains, coffeeStains, bloodStains, oilStains, mudStains, removePetStains, cleanCarpetAtHome, removeStains];

export const POSTS = MODULES.map((m) => ({ ...m.post, Body: m.Body, Conclusion: m.Conclusion })).sort((a, b) =>
  b.datePublished.localeCompare(a.datePublished)
);

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);
export const postHref = (slug) => `/blog/${slug}/`;

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
