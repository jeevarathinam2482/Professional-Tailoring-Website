# Sri Bharathi Tailors website

Recreated static frontend plus a small Node/Express backend for the enquiry form.

## Run in VS Code
1. Install Node.js 18 or newer.
2. Open this folder in VS Code, then open the terminal.
3. `npm install`
4. `npm run dev` (or `npm start`), then visit http://localhost:3000

## Structure
- `public/` - the six pages, `css/styles.css`, `js/main.js` (menu and form), `js/gallery.js` (photo list)
- `server.js` - serves `public/` and handles `POST /api/enquiry`
- `data/enquiries.json` - created automatically when the first enquiry arrives

## Read enquiries
Start with `ADMIN_KEY=yourSecret npm start` (PowerShell: `$env:ADMIN_KEY="yourSecret"; npm start`), then
`curl -H "x-admin-key: yourSecret" http://localhost:3000/api/enquiries`

## Before going live
- Images (logo, hero) load from the old GHL file host. Download them and place them in `public/images/`, then update the paths in the HTML, or they may stop loading.
- Add real design photos to `public/images/gallery/` and list them in `public/js/gallery.js`.
- Deploy to any Node host (Render, Railway, a VPS). Static-only hosting will not run the enquiry backend.
- This is a recreation from the live site's public text. Services, About and Contact pages are built from the home page content, so edit the wording and add prices where you want.
