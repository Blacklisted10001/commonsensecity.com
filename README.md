# CommonSenseCity.com

A single-page static quote-of-the-day website built with plain HTML, CSS, and vanilla JavaScript. It has no backend, no database, no build step, and no paid API dependency.

## Files

- `index.html` - main website page
- `styles.css` - responsive styling
- `script.js` - local daily quote rotation and sharing
- `404.html` - custom not-found page
- `robots.txt` - crawler instructions
- `sitemap.xml` - sitemap for search engines
- `common.js` - GA4 setup and click tracking
- `assets/logo.png` - current logo image
- `assets/logo.svg` - temporary logo placeholder kept as a fallback/reference
- `assets/favicon.svg` - temporary favicon placeholder
- `assets/social-preview.svg` - temporary social sharing preview image

## Replace The Logo

The site currently uses `assets/logo.png`. To replace it later:

1. Add your logo file to the `assets` folder.
2. If your file is named `logo.png`, it will work immediately.
3. If your file has another name, update the image paths in `index.html` and `404.html`.
4. Keep the alt text descriptive, such as `CommonSenseCity.com logo`.

## Test Locally

Open `index.html` directly in your browser. The daily quote, sharing buttons, responsive layout, and 404 page do not require Node.js or any build tools.

## Add Google Analytics 4

1. Go to [Google Analytics](https://analytics.google.com/).
2. Create or select an account.
3. Create a new **GA4 property** for `CommonSenseCity.com`.
4. Add a **Web** data stream.
5. Enter `https://commonsensecity.com` as the website URL.
6. Copy the **Measurement ID**. It starts with `G-`.
7. Open `common.js`.
8. Replace `G-XXXXXXXXXX` with your real Measurement ID.
9. Commit and upload the updated file to GitHub.

The `common.js` file is already included on `index.html` and `404.html`. It tracks page views through GA4 and sends click events for links, buttons, share buttons, and the copy-link action.

## Deploy With Hostinger Or Bluehost File Manager

1. Sign in to your hosting account.
2. Open the hosting file manager.
3. Go to the public website folder, commonly named `public_html`.
4. Upload all files and the `assets` folder.
5. Make sure `index.html`, `404.html`, `robots.txt`, and `sitemap.xml` are at the top level of `public_html`.
6. Visit `https://commonsensecity.com/` after DNS and SSL are active.

## Deploy With Netlify Drag And Drop

1. Go to Netlify and sign in.
2. Open **Sites**.
3. Drag the whole project folder into the deploy area.
4. Netlify will publish the static site automatically.
5. Add `commonsensecity.com` as a custom domain in Netlify domain settings.

## Deploy With Cloudflare Pages

1. Go to Cloudflare and sign in.
2. Open **Workers & Pages**.
3. Choose **Create application**, then **Pages**.
4. Select **Upload assets** if you want a no-code upload.
5. Upload the full project folder.
6. Leave build settings empty because this site has no build step.
7. Add `commonsensecity.com` as a custom domain in the Pages project settings.

## Deploy With GitHub Pages

1. Create a new GitHub repository, for example `commonsensecity.com`.
2. Upload all website files and the `assets` folder to the repository.
3. Make sure `index.html`, `404.html`, `robots.txt`, and `sitemap.xml` are in the repository root.
4. Open the repository settings.
5. Go to **Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select the `main` branch and the root folder.
8. Save the setting and wait for GitHub Pages to publish the site.
9. To use `commonsensecity.com`, add it as the custom domain in the GitHub Pages settings and update your DNS records with your domain registrar.

## SEO Notes

Before launch, update these if needed:

- Replace `https://commonsensecity.com/assets/social-preview.svg` with a real social preview image if you want a custom branded preview.
- Add real Privacy Policy and Contact pages, or update the footer links to point to the correct URLs.
- Confirm the canonical URL is correct for the final domain.
