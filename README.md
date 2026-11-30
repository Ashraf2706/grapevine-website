# The Grapevine Institute website (draft)

A plain static site: HTML, CSS and a small script. No build step, no framework, no dependencies.

## Files

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About |
| `bulletin-board.html` | Bulletin Board |
| `donations.html` | Donations |
| `contact.html` | Contact |
| `assets/shared.css` | Colors, type, header, buttons, footer (used by every page) |
| `assets/site.js` | Home slideshow, pioneer index, folder tabs, donation widget |
| `assets/elephant.png` | Logo (Pan-African green version) |

Each page also has a short `<style>` block in its `<head>` for styles only that page uses.

## Preview locally

Open `index.html` in a browser, or run a local server from this folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Deploy to Cloudflare Pages

1. Put this folder in a GitHub repository (or use Direct Upload in the Cloudflare dashboard).
2. Cloudflare dashboard > Workers & Pages > Create > Pages, connect the repo.
3. Build command: none. Output directory: `/` (the folder root).
4. Once approved, add the custom domain `thegrapevineinstitute.org` in the project's Custom domains tab.
   Only the website records change; leave email (MX/TXT) records alone.

## Still to do before launch

- **Photos.** Every tan/brown block marked `[ Photo ... ]` is a placeholder. Replace each with an `<img>`
  or a `background-image` on that element:
  - Home slideshow: 5 landscape photos (2000px+ wide), on the `.slide` elements in `index.html`.
  - Home corridors: 5 street photos, on the `.tile` elements.
  - The Embrace memorial photo (Home and About), the Bulletin Board banner, team portraits (`.portrait`),
    pioneer portraits (`.thumb`).
- **Donation provider.** The "Continue to secure payment" button is wired in `assets/site.js`
  (search for "Hand-off to the payment provider") and only needs the provider's checkout link.
- **Contact form.** It has no backend yet. Connect it to a form service (for example Formspree or
  Cloudflare Workers) or remove it.
- **Placeholders in brackets.** Social media links, the institute's email address.
- **Adding pioneers.** Add the person to the `PIONEERS` list in `assets/site.js` and a matching
  `<button class="entry">` in `bulletin-board.html` (instructions are in the script's comments).
