# Utsav Kumar - Portfolio

Static site, no build step. Open `index.html` in a browser, or serve the folder with any static host.

```
index.html        markup for all five pages
css/style.css     design tokens (top of file) and styles
js/main.js        hash router, page-wipe transition, count-up, copy button
assets/           hero cutout (black and white) and About photo
```

## Pages
Pages are routed by URL hash: `#home`, `#about`, `#skills`, `#education`, `#contact`.
Each is a `<section class="page" data-route="...">` in `index.html`.
To add a page, add a section, a nav link with a matching `data-route`, and add the name to the `order` array in `js/main.js`.

## Editing
- Colors, fonts and radius: the `:root` block at the top of `css/style.css`.
- Content: edit the text in `index.html`.
- Photos: replace the files in `assets/` and keep the names, or update the `src` paths.
- Fonts (Poppins, Inter) load from Google Fonts, so the first load needs internet.

## Deployment
GitHub Actions deploys the site to GitHub Pages whenever changes are pushed to `master`.
In the repository settings, open **Pages** and set **Build and deployment → Source** to **GitHub Actions**.
The deployment URL is shown in the workflow run and the repository's Pages settings.
