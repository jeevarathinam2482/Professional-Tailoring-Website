# Tailor Website Template

A complete, responsive website template for a tailor shop or boutique. It includes ready-made pages for services, gallery, reviews, company information, and enquiries.

**Official live website:** [https://sribharathitailors.com](https://sribharathitailors.com)

This repository is based on the Sri Bharathi Tailors website and can be reused as a template for other tailoring businesses.

## Pages

- Home
- Tailoring Services
- Gallery
- About Us
- Customer Reviews
- Contact and Directions

## Features

- Responsive desktop and mobile design
- Six complete HTML pages
- Mobile navigation
- Gallery page
- Enquiry form with server-side storage
- Basic enquiry rate limiting
- Google Maps integration
- SEO title, description, Open Graph tags, and canonical URLs
- Ready structure for custom business branding

## Languages and Technologies

- **HTML5** — page structure and content
- **CSS3** — styling and responsive layouts
- **JavaScript** — client-side interactions
- **Node.js** — server runtime
- **Express.js** — web server and enquiry API

### Enquiry Form

The website includes an enquiry form connected to an Express API endpoint. Submissions are validated and stored in a local JSON file. The project also includes a simple request limit and an admin-key-protected endpoint for viewing enquiries.

### Fonts and Analytics

The live website loads fonts from Google Fonts and includes Google Tag Manager. These are external services used by the website; they are not programming languages or frameworks.

## Project Structure

```text
sri-bharathi-tailors/
|-- public/
|   |-- css/
|   |   `-- styles.css
|   |-- js/
|   |   |-- main.js
|   |   `-- gallery.js
|   |-- images/
|   |   `-- gallery/
|   |-- index.html
|   |-- services.html
|   |-- gallery.html
|   |-- about.html
|   |-- reviews.html
|   `-- contact.html
|-- data/
|-- server.js
|-- package.json
|-- package-lock.json
|-- .env.example
|-- .gitignore
`-- README.md
```

## Local Setup

### Requirements

- Node.js 18 or newer
- npm

### Run the website

```powershell
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

For automatic server restarts during development:

```powershell
npm run dev
```

## Customize the Template

Update the business information and content in:

- `public/index.html`
- `public/services.html`
- `public/gallery.html`
- `public/about.html`
- `public/reviews.html`
- `public/contact.html`
- `public/css/styles.css`

Replace the hosted logo and banner images by adding local files inside `public/images/`, then update the image paths in the HTML files.

Add gallery images inside `public/images/gallery/` and register them in `public/js/gallery.js`.

Update the Google Maps destination in `public/contact.html` to use the new shop address.

## Enquiry Data

The enquiry form sends submissions to `POST /api/enquiry`. Saved enquiries are stored locally in:

```text
data/enquiries.json
```

This file is created automatically after the first submission and is intentionally excluded from Git.

## Protected Enquiry Viewer

Set an administration key before starting the server:

```powershell
$env:ADMIN_KEY="replace-with-a-secret-key"
npm start
```

View saved enquiries:

```powershell
Invoke-RestMethod `
  -Uri "http://localhost:3000/api/enquiries" `
  -Headers @{ "x-admin-key" = "replace-with-a-secret-key" }
```

Do not commit the `ADMIN_KEY` or a real `.env` file.

## Deployment

The project can be deployed to any Node.js hosting platform, including Render, Railway, or a VPS.

Before deployment:

1. Add the final business name and location.
2. Replace external demo images with original optimized images.
3. Add real gallery photos.
4. Update the domain in canonical URLs.
5. Set `PORT` and `ADMIN_KEY` in the hosting environment.
6. Configure persistent storage if enquiry data must remain available across deployments.

## Git and GitHub

Initialize and publish the project:

```powershell
git init
git add .
git commit -m "Initial tailor website template"
git branch -M main
git remote add origin <YOUR-GITHUB-REPOSITORY-URL>
git push -u origin main
```

`node_modules/`, `.env`, and stored enquiry data are excluded by `.gitignore`.

## License

This template is provided for website customization and reuse. Replace brand names, logos, photographs, reviews, maps, and business details before publishing a different business website.
