# splash&scrub

## Stack

- React (JavaScript) with Vite
- Tailwind CSS v4 through `@tailwindcss/vite`
- Blinker (weights 400 and 600) for headings
- Inter Variable for sans-serif text
- `lucide-react` and `react-icons` for icons
- `react-map-gl` with `maplibre-gl` for maps

## Folder structure

- `src/components/` — shared components
- `src/sections/` — page sections
- `src/data/` — repeated content
- `src/assets/images/` — image assets
- `src/assets/icons/` — icon assets
- `design/` — reference mockup

## Project rules

- Match the mockup in `/design` exactly.
- Keep section order: Navbar, Hero, Services, About, Testimonials, Portfolio, Map, CTA, FAQ, Footer.
- Repeated content lives in `src/data`.
- Keep the global theme limited to the two font tokens in `src/index.css`; do not add a color theme or custom colors.
