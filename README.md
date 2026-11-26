# Modern Auto Repair & Body Shop website

The new website for Modern Auto Repair & Body Shop (1116 Mid-Way Blvd, Mississauga). It's plain HTML, CSS and JavaScript, so it costs nothing to host and loads fast on phones.

See **[PROPOSAL.md](PROPOSAL.md)** for what changed from the old site, why, and what needs the owner's sign-off before launch.

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Home: call, book, body estimate, services overview, offers, FAQ, map and hours |
| `services.html` | Mechanical repairs and maintenance |
| `collision.html` | Body shop, collision and insurance claims |
| `fleet.html` | Safety certificates, yellow-sticker inspections, fleet accounts |
| `about.html` | Tony's story and Ontario links |
| `contact.html` | Booking and estimate request form, with photo upload |
| `404.html` | Not-found page |
| `about/about.htm`, `contact/contact.htm`, `Specials/Specials.htm`, `default.htm` | Redirects from the old site's URLs |

## Editing

Edit the source files in `src/`, not the HTML files in the root:

- `src/pages/*.html`: the content of each page
- `src/partials/layout.html`: header, footer and mobile action bar (shared by every page)
- `src/partials/find.html`: hours, address and map block
- `src/partials/quote.html`: the 4-step quote form
- `src/partials/coupons.html`: current offers
- `src/partials/schema.html`: business details for Google

Then rebuild:

```bash
python3 build.py
```

Shop settings (form endpoint, email, hours used for the "Open now" status) are at the top of `assets/js/main.js`.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Preview online (GitHub Pages)

In the repo on GitHub: **Settings > Pages > Build and deployment > Deploy from a branch > `main` / root**. After a minute the site is live at `https://jashan-s.github.io/ModernAutoWeb/`.

## Going live on modernauto.ca

1. Add a file named `CNAME` containing `www.modernauto.ca`.
2. At the domain registrar, point `www` (CNAME record) to `jashan-s.github.io`, and the bare domain to GitHub Pages' IP addresses (listed in GitHub's Pages docs).
3. In Settings > Pages, set the custom domain and tick "Enforce HTTPS".

## Photos

Pages reference shop photos as `{{img:33}}` (photo 33 from the old site). Until the photos are copied into the repo, they load from the old modernauto.ca server. **Before moving the domain**, run:

```bash
pip install pillow
python3 fetch_photos.py
python3 build.py
```

## Google reviews

Paste the shop's own Google reviews into the `REVIEWS` list at the top of `assets/js/main.js`.

## Booking form

Set `FORM_ENDPOINT` in `assets/js/main.js` to a Formspree or Web3Forms endpoint, and requests (including photos) arrive by email. While it's blank, the form opens the visitor's email app with the request filled in.

## Credits

Typeface: Archivo (SIL Open Font License), self-hosted in `assets/fonts/`.
