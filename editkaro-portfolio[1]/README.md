# Editkaro.in – Portfolio (Static Site)

A sleek, responsive portfolio page for **Editkaro.in** built with HTML, CSS and vanilla JS.

## Features
- Category filters (Short Form, Long Form, Gaming, Football, eCommerce Ads, Documentary, Color Grading, Anime, Ads)
- Search by title, tags, or client
- Responsive CSS grid with elegant hover effects
- Light/dark theme toggle (saved in localStorage)
- Video lightbox (supports YouTube embed or any hosted video URL)
- Lazy poster SVG placeholders (replace with real thumbnails)
- Accessible: ARIA roles, keyboard-close (Escape) for lightbox

## Quick Start (Local)
Open `index.html` directly, or serve with a simple static server:
```bash
# Python 3
python -m http.server 8080
# then visit http://localhost:8080
```

## Add Your Work
1. Replace the poster images in `assets/posters/` with real thumbnails (keep names or update `projects.json`).
2. Edit `projects.json` to add real project entries:
   - `category`: one of `short-form | long-form | gaming | football | ecommerce | documentary | color-grading | anime | ads`
   - `poster`: path under `assets/`
   - `video`: full URL. If YouTube, a normal watch URL is OK; it will auto-convert to embed.
3. (Optional) Update contact links in the footer.

## Deploy
- **Netlify / Vercel / GitHub Pages**: drag-and-drop or point to this folder as a static site.
- Ensure all assets paths remain relative as provided.

## Credits
Designed & coded for a mini-project by ChatGPT for the Editkaro.in brief.
