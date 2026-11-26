# Modern Auto: website rebuild proposal

**For:** Tony Kahlon, Modern Auto Repair & Body Shop, 1116 Mid-Way Blvd, Mississauga
**Prepared:** November 2026

## Bottom line

The current site (modernauto.ca) has the phone numbers and address, but nothing that turns a visitor into a booked job. It has no hours, no way to book or request an estimate, no service pages Google can rank, and it's hard to use on a phone, which is where most "mechanic near me" searches happen.

The new site in this repo is built around three money-making actions: **call, book, and send photos for a body estimate**. It also adds pages aimed at higher-value work: collision/insurance jobs and fleet or yellow-sticker inspections.

The single biggest win is outside the website itself: a fully filled-in **Google Business Profile** with hours, photos and a steady flow of reviews (see section 4).

---

## 1. What's wrong with the current site

| Problem | Why it costs money |
|---|---|
| No business hours anywhere | Customers don't know if they can come today, so they call the next shop on Google |
| No booking or estimate request | Anyone browsing in the evening or on a weekend has no way to reach you, so the lead is lost |
| Services are only listed on the "Specials" page | Google can't match you to searches like "brake repair Mississauga" or "yellow sticker inspection" |
| No mobile layout | Most local searches happen on phones, and a desktop-only page sends people back to search |
| Phone numbers labelled "B-" and "C-" with no explanation | People don't know which to call, or whether they can text |
| Email address is hidden (Cloudflare-encoded) | Fewer people email you |
| No collision or insurance messaging | Insurers steer drivers to their own network shops. Many drivers don't know they can choose you |
| No reviews or trust signals beyond the About text | New customers have no social proof |
| No search-engine setup (structured data, sitemap, page descriptions) | Lower ranking in Google Maps and search |
| Dated `.htm` pages, no copyright year | Looks unmaintained, which suggests the shop might be too |

## Revision 2 (after first feedback)

- Restyled after the reference mockup: full-width shop photo hero, heavy italic headlines, pill buttons, floating nav, yellow specials band, scrolling ticker. The collision page follows the PAL Auto layout (photo cards plus an insurance banner).
- Brand yellow taken from Tony's business card and the inspection-station sign (#FFF200), with the card's red and black.
- Real shop photos from the old site.
- New "What's that light on your dash?" decoder that links straight into a quote.
- 4-step quote form (Need, Vehicle, You, Send) with photo upload for body work.
- Hours updated to Mon to Sat, 9 am to 6 pm, Sunday closed. Address now includes Unit 8.

## 2. What the new site includes

Ranked by expected impact on revenue.

| # | Feature | Where | What it does for the business |
|---|---|---|---|
| 1 | **Tap-to-call everywhere**, plus a sticky bottom bar on phones (Call / Book / Directions) | Every page | Removes every step between "found you" and "phone ringing" |
| 2 | **Online booking request** with a 5% online-booking discount | `contact.html` | Captures after-hours and weekend leads. The discount reuses your existing 5% web offer as a reason to book online |
| 3 | **Photo estimate for body work** (upload, or text photos to the cell) | `contact.html`, `collision.html`, home page | Collision jobs are the highest-value tickets. Quick photo quotes win them before the customer calls three other shops |
| 4 | **"Your shop, your choice" insurance messaging** plus an "after an accident" checklist | `collision.html`, home FAQ | Wins back insurance work that insurers would otherwise steer to their network shops |
| 5 | **Fleet and yellow-sticker page** with a fleet enquiry | `fleet.html` | Recurring business-to-business revenue: annual inspections and scheduled maintenance for local companies. The Mid-Way Blvd industrial area is full of them |
| 6 | **Hours with a live "Open now / Opens at" status** and a Google Map | Every page | Answers the first question customers have |
| 7 | **Separate pages for repairs, body work and fleet**, each with its own Google title and description | 3 service pages | Lets Google rank you for each type of search, not just your name |
| 8 | **Structured data for Google** (business type, address, hours, services, founding year), sitemap, robots.txt | Behind the scenes | Helps Google Maps and search show your details correctly |
| 9 | **Google review prompt** | Home page | Steady new reviews are the biggest factor in Google Maps ranking |
| 10 | **Your story: Tony, since 1994, Class A mechanic, engineering degrees** | Home, About | Thirty years under one owner is a real advantage over chains. The site now leads with it |
| 11 | **Existing offers kept** (5% off, free rust-proofing with a complete brake job) | Home, Services | Kept as they are, just made more visible |
| 12 | **Old links redirect** (`/about/about.htm` and the others) | Behind the scenes | Keeps any Google ranking and bookmarks the old pages had |
| 13 | Fast, works on every phone, accessible, no monthly hosting fee | Whole site | Plain HTML/CSS with no page builder, so it loads quickly and costs nothing to host |

## 3. Things Tony needs to confirm before launch

The site uses the information from the current site and the shop's Yellow Pages listing. A few items are **placeholders or reasonable assumptions** that must be checked:

| Item | What the draft currently says | Confirm or correct |
|---|---|---|
| Hours | Mon to Sat 9 am to 6 pm, Sun closed (**confirmed**) | Done |
| Phone labels | 905 number = "Shop", 416 number = "Cell or text" | Is that what B- and C- mean? Is it OK to text photos to the cell? |
| Insurance claims | "We deal with the adjuster for you" | Does the shop handle the adjuster directly? |
| Towing | "If the car can't be driven, we'll help arrange getting it to the shop" | Does the shop tow, or have a tow partner? (The logo is a tow truck.) |
| Inspections | Safety standards certificates and yellow-sticker inspections. The old site shows the Motor Vehicle Inspection Station sign | Confirm the MVIS licence is current and covers both |
| Pre-purchase inspections | Listed on the fleet page | Offered? |
| Pick-up step | "Show you the old parts if you want" | OK to promise? |
| 5% discount | Applies to the whole invoice when booking online or mentioning the site, taxes extra | Any exclusions (for example, insurance-paid jobs)? |
| Free estimates | "Free written estimates" for body work | Confirm |
| Languages | Not mentioned | If the shop serves customers in Punjabi or Hindi, saying so on the site is a strong draw in Peel Region |
| Warranty | Not mentioned | If there's a parts and labour warranty, it should be on the site |
| Photos | Uses the shop's own 2012 photos from the old site | Fine for now. Newer photos (current storefront, recent paint jobs) would be better. Run `fetch_photos.py` before the domain switch |
| Google reviews | Section links to Google; no reviews copied yet | Paste 6 to 8 of the shop's own Google reviews into `REVIEWS` in `assets/js/main.js` |
| Unit number | Unit 8 (from the business card) | Confirm |

## 4. Changes outside the website (high impact, low cost)

| Action | Cost | Why |
|---|---|---|
| **Claim and complete the Google Business Profile**: hours, all services, photos, "Book" link to the new site | Free | This is what shows up in Google Maps. For local shops it usually brings more customers than the website itself |
| **Ask every happy customer for a Google review**: a QR code at the counter, or a text after pickup | Free | Reviews drive Maps ranking and trust |
| Make the name, address and phone **identical** on Google, Yellow Pages, Bing, Apple Maps and Facebook | Free | Mismatched listings hurt ranking |
| Move to an `@modernauto.ca` email address | About $0 to $8/month | Looks more established than a Gmail address |
| Consider Google Local Services Ads if available for auto repair in this area | Pay per lead | Puts the shop at the very top of results with a "Google" badge, and you only pay for calls |

## 5. Phase 2 (optional, after launch)

| Feature | What it needs | Benefit |
|---|---|---|
| Real-time online scheduling with text confirmations | Shop management software (for example Tekmetric, Shopmonkey, AutoLeap or Mitchell 1) | Customers pick an actual slot. Fewer phone calls |
| Digital inspections: photos and notes texted to the customer with approve/decline | Same software | Shops that do this typically sell more of the recommended work, because customers can see the worn part |
| Service reminders by text or email (oil, seasonal tires, yellow-sticker renewal) | Same software or a simple mailing list | Brings customers back without advertising |
| Customer financing for large repairs | Third-party lender | Turns "I'll wait" into "let's fix it now" on big jobs |
| A Punjabi and Hindi page | Translation | Reaches more of the local community |

## 6. Costs and launch steps

| Item | Cost |
|---|---|
| Hosting (GitHub Pages or Netlify) | $0 |
| Domain (modernauto.ca, already owned) | Existing renewal |
| Form service so booking and estimate requests (with photos) arrive by email, for example Formspree or Web3Forms | Free tier to start |

**Launch steps**

1. Tony reviews the preview and the confirm list in section 3.
2. Update hours, labels and copy. Add real photos.
3. Create a free form-service account and paste the endpoint into `assets/js/main.js` (`FORM_ENDPOINT`). Until then, forms open the customer's email app instead.
4. Point the modernauto.ca domain at the new host. The registrar login is needed for this.
5. Submit `sitemap.xml` in Google Search Console, then update the Google Business Profile website and booking link.
