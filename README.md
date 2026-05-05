# Portfolio SvelteKit - Indra Oktaviano

Portfolio website converted from vanilla HTML to SvelteKit.

## Setup

```bash
npm install
npm run dev
```

## Structure

```
src/
├── lib/
│   ├── components/    # UI components (Navbar, Hero, etc.)
│   └── stores/      # Svelte stores (theme)
├── routes/
│   ├── +page.svelte    # Main single page
│   └── +layout.svelte  # Root layout with fade-in observer
└── app.css          # Global CSS variables
```

## Tech Stack

- SvelteKit
- Vanilla JavaScript
- Font Awesome 6 (CDN)
- Google Fonts (Poppins)
- CSS Custom Properties for theming