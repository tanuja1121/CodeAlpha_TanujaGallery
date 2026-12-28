# TANUJA Gallery — Visual Collection

A responsive, interactive photography gallery created for **CodeAlpha Frontend Development Internship — Task 1: Image Gallery**.

## Run locally

1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. Alternatively, open the folder in VS Code and use the Live Server extension.
   For reliable browser storage and image downloads, Live Server (or another local HTTP server) is recommended.

No npm install, API keys, backend, build command, or internet connection is required for the gallery. The source-credit links need an internet connection.

## Technology

- **HTML5:** semantic layout, accessible controls and native modal dialog.
- **CSS3:** responsive grid, Flexbox, custom properties, media queries, transitions and hover effects.
- **Vanilla JavaScript:** DOM manipulation, event listeners, filtering, lightbox navigation and localStorage.

## CodeAlpha requirement checklist

| Requirement | Implementation |
| --- | --- |
| HTML & CSS image gallery | Responsive multi-column gallery grid |
| JavaScript next/previous | Circular navigation in the viewer |
| Lightbox | Full-screen native dialog |
| Hover effects | Image zoom and reveal overlay |
| Smooth transitions | Photo animation, theme and button transitions |
| Responsive screens | Desktop, tablet and mobile layouts |
| Bonus — filters/categories | Nature, Architecture, Travel, Everyday |

## Extra functionality

- Search photos by title, category or description.
- Save and remove favourites; favourites persist in the browser.
- Light and dark theme, persisted with localStorage.
- Standard and compact grid layouts.
- Clickable thumbnails in the lightbox.
- Keyboard arrows and Escape, touch-swipe navigation.
- Download local photo files.
- Empty states and accessible button labels.
- 100 bundled photographs across four categories, plus the supplied hero collage.

## Project structure

```text
CodeAlpha_TanujaGallery/
├── index.html           # Semantic layout and UI
├── style.css            # Styling, themes and breakpoints
├── script.js            # Gallery data and interactivity
├── assets/images/       # 100 local JPG photos
├── assets/hero-collage.webp # Supplied hero collage
├── PHOTO_CREDITS.md     # Image sources
└── README.md            # Setup and requirement checklist
```

## How the project works

1. The HTML defines the navigation, hero, category filters, gallery container and dialog.
2. CSS lays out the grid and makes it responsive using media queries.
3. JavaScript stores the photo information in a single array.
4. The filter function combines category, search query and favourites; it renders the matching images.
5. Clicking a photo opens the lightbox. Next/previous buttons update the visible photo using its position in the current filtered list.
6. localStorage remembers saved photos, theme and grid preference on the same browser.

## Submission checklist

- [ ] Create a public GitHub repository named `CodeAlpha_TanujaGallery`.
- [ ] Upload all project files, keeping the assets folder structure intact.
- [ ] Optionally enable GitHub Pages (Settings → Pages → Deploy from a branch → main / root).
- [ ] Record a short video showing the gallery, categories, search, lightbox, mobile layout and theme.
- [ ] Post the explanation on LinkedIn and include the GitHub repo link; tag CodeAlpha.
- [ ] Submit via the official submission form shared in the internship WhatsApp group.
- [ ] Complete at least one additional assigned project to meet the minimum certificate requirement.

## Image sources

Sample photographs are bundled locally and sourced from Unsplash. See `PHOTO_CREDITS.md` for the original source links. See the Unsplash license at https://unsplash.com/license.

The source code is a custom internship project; the photographs are not claimed as original work.
