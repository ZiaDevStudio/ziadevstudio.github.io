# ZiaDevStudio

Static agency homepage and three fictional commercial website concepts. The project uses HTML, CSS and vanilla JavaScript only, with no build step or external JavaScript or CSS dependencies. The demos use optimized remote photographs from Unsplash and local SVG fallbacks.

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. A local server is recommended so relative paths behave the same way they do on GitHub Pages.

## Publish with GitHub Pages

Choose the `main` branch and repository root as the publishing source. The homepage and all three demo directories are static and need no build command.

## Demonstrations

- `demos/restaurant/` — Ember & Salt, a restaurant website concept
- `demos/school/` — Willowmere Academy, a school website concept
- `demos/construction/` — Meridian Build Co., a construction company concept

Each demo is clearly identified as fictional. Forms validate and show confirmation feedback locally, but do not transmit or store submissions. Replace the sample business information and connect a real, approved form or booking service before using any demo for a business.

## Launch checklist

- The agency contact links use ZiaDevStudio’s supplied WhatsApp number and Gmail address.
- Replace each demo’s fictional location, hours, menu, school details and project content before presenting it as a real business site.
- Connect each inquiry form to a real, approved submission workflow before accepting inquiries.
- Confirm the public origin used for canonical and social preview metadata if the GitHub Pages address changes.
- Unsplash photography is used under the Unsplash License. Specific photo page links and creator names are listed in [`demos/README.md`](demos/README.md).

## Structure

```text
.
├── assets/
│   └── social-preview.svg
├── css/
│   └── styles.css
├── demos/
│   ├── assets/
│   │   ├── demos.css
│   │   ├── demos.js
│   │   └── photo-fallback.svg
│   ├── construction/
│   ├── restaurant/
│   ├── school/
│   └── README.md
├── favicon.svg
├── index.html
├── js/
│   └── main.js
└── README.md
```
