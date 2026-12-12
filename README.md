# SJ EXPRESS

Pickup, delivery and errand ordering site for SJ EXPRESS, Makurdi, Benue State.
"Convenience, Delivered."

This is a plain static website: HTML, CSS and JavaScript. There is no build step and no dependencies.

## What works now
- Home, Delivery, Errands, Marketplace ("Coming soon"), Help and How it works screens.
- Delivery and Errand ordering with a 4-step flow (Type, Locations, Details, Review).
- Live service charges: zone-to-zone delivery prices, laundry per pair, gas refill options.
- Order review, then "Send order on WhatsApp" opens WhatsApp with the whole order typed in.

## What does NOT exist yet
- No backend, database, accounts, payments, order saving or tracking.
- Orders only reach SJ EXPRESS when the customer taps send in WhatsApp.
- The Marketplace is a "Coming soon" page only.

## Files
| File | What it is |
|---|---|
| `index.html` | The page and all its screens |
| `styles.css` | All styling |
| `app.js` | All behaviour, prices, zones and errand questions |
| `logo-light.png` | Logo for the dark banner and splash screen |
| `apple-touch-icon.png` | Home screen icon and browser tab icon |
| `netlify.toml` | Netlify settings |
| `package.json` | Project info (no dependencies) |

All files sit in one folder on purpose, so they are easy to upload from a phone.

## Deploy with GitHub and Netlify
1. Create a new repository on GitHub.
2. Upload every file in this folder to it (Add file, then Upload files).
3. On Netlify: Add new site, then Import an existing project, choose GitHub and pick the repository.
4. Leave the build command empty and set the publish directory to `.` (netlify.toml already says this).
5. Deploy. Every time you change a file on GitHub, Netlify updates the site.

Quick option without GitHub: open https://app.netlify.com/drop and drop the folder (or a zip of it).

## Editing the site
- **Prices, zones, areas and errand questions:** the top of `app.js`, above the line `END of the part you edit`.
  - `PRICES`: price between two zones, like `"A-B": 2000`.
  - `SAME_ZONE_PRICE`: price inside one zone.
  - `ZONES`: which areas belong to which zone.
  - `FOOD_CHARGE_LOW`, `FOOD_CHARGE_HIGH`, `LAUNDRY_FIRST_PAIR`, `LAUNDRY_EXTRA_PAIR`, `GAS_FIXED_CHARGE`: errand charges.
  - `ERRAND_FORMS`: the questions each errand asks.
- **WhatsApp number:** `NUMBER` in `app.js`, plus the `https://wa.me/2349015808283` links in `index.html` (7 places). Search for `2349015808283` and replace each.
- **Colors:** the `:root` section at the top of `styles.css`.

## Notes
- Fonts (Barlow, Barlow Condensed) load from Google Fonts, so the first visit needs internet. The page falls back to system fonts if they cannot load.
- Navigation uses `#` links (like `#delivery`), so no server redirect settings are needed.
