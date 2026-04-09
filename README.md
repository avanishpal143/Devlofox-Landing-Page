# Devlofox Technologies — React Website

A fully responsive, multi-page agency website built with React, Vite, and React Router DOM. Features smooth scroll animations, a custom cursor, particle canvas background, glass morphism UI, and a floating dock navigation — all styled with pure CSS and inline styles (no Tailwind dependency).

---

## Live Preview

Run locally:

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI component library |
| Vite | 8 | Build tool & dev server |
| React Router DOM | 7 | Client-side routing |
| GSAP | 3.12 | Animation library (installed, available for use) |
| Framer Motion | 12 | Animation library (installed, available for use) |
| Google Fonts | — | Plus Jakarta Sans, Inter, Manrope |
| Material Symbols | — | Icon font from Google |

---

## Project Structure

```
devlofox-react/
├── public/
│   └── favicon.svg               # Browser tab icon
│
├── src/
│   ├── assets/                   # Static assets (images, icons)
│   │
│   ├── components/               # Reusable UI components
│   │   ├── Cursor.jsx            # Custom animated cursor with ring effect
│   │   ├── Dock.jsx              # Floating glass navigation dock (desktop)
│   │   ├── Footer.jsx            # Shared site footer
│   │   ├── Navbar.jsx            # Fixed top navigation with mobile hamburger
│   │   ├── ParticleCanvas.jsx    # Animated particle network background
│   │   ├── ScrollProgress.jsx    # Top scroll progress bar
│   │   └── Toast.jsx             # Notification toast component
│   │
│   ├── hooks/                    # Custom React hooks
│   │   ├── useReveal.js          # IntersectionObserver scroll reveal
│   │   └── useToast.js           # Toast notification state management
│   │
│   ├── pages/                    # Route-level page components
│   │   ├── Home.jsx              # Landing page — hero, services, stats, CTA
│   │   ├── Work.jsx              # Portfolio page — bento grid with filters
│   │   ├── Services.jsx          # Services page — cards, pricing, mini form
│   │   ├── Process.jsx           # Process page — 4-step methodology, timeline
│   │   ├── About.jsx             # About page — team, mission, story timeline
│   │   └── Contact.jsx           # Contact page — full form, FAQ accordion
│   │
│   ├── App.jsx                   # Root component — router setup, layout
│   ├── index.css                 # Global styles, CSS variables, animations
│   └── main.jsx                  # React DOM entry point
│
├── index.html                    # HTML shell with Google Fonts links
├── vite.config.js                # Vite configuration
├── eslint.config.js              # ESLint configuration
└── package.json                  # Dependencies and scripts
```

---

## Pages

### Home `/`
- Full-screen hero section with floating gradient blobs
- Animated ticker/marquee strip
- Services grid (4 cards with glass morphism)
- "Why Us" asymmetric layout with floating stat card
- Stats counter section
- Testimonials grid
- Full-width gradient CTA banner

### Work `/work`
- Hero with featured project showcase
- Filter buttons (All, Web, Mobile, Branding, AI)
- Bento grid portfolio layout with hover effects
- Stats section
- CTA section

### Services `/services`
- Hero with animated badge
- Core service domain cards (Web Dev, Marketing, Branding, Data)
- Pricing tiers (Prototype / Scale Engine / Enterprise)
- CTA section with embedded strategy call form

### Process `/process`
- Hero with rotating settings icon
- Sticky sidebar navigation for 4 pillars
- Detailed step cards (Discovery, Architecture, Sprints, Scale)
- Horizontal operational timeline
- Tech stack grid (React, Tailwind, Rust/Go, AWS, PostgreSQL, OpenAI)
- Bento-style CTA with metrics

### About `/about`
- Atmospheric hero with gradient text
- Stats bento grid (Global Presence, Uptime, End Users)
- Mission & Vision asymmetric layout
- Team cards with hover color reveal
- Story timeline (2018 → 2021 → 2024)
- Glass panel CTA

### Contact `/contact`
- Hero with gradient headline
- Multi-step inquiry form:
  - Name & Email fields
  - Project type selector (Web / SEO / Branding)
  - Budget range radio buttons
  - Project vision textarea
- Direct contact info (email, address)
- Social media links (X, LinkedIn, Instagram)
- FAQ accordion (4 questions)

---

## Components

### `Navbar.jsx`
Fixed top navigation bar. Scrolled state changes background opacity. Active route highlighted via `NavLink`. Mobile hamburger menu toggles a dropdown. "Start Project" button routes to `/contact`.

### `Footer.jsx`
Full-width footer with logo, navigation links, and social icons. Logo click navigates to home.

### `Dock.jsx`
Floating glass pill at the bottom of the screen (desktop only, hidden on mobile via CSS media query). Shows active page with filled icon variant. Hover lifts items with `translateY`.

### `Cursor.jsx`
Custom cursor replaces the default browser cursor. Uses `requestAnimationFrame` for smooth ring lag effect. Cursor and ring scale up on hover over interactive elements.

### `ParticleCanvas.jsx`
Full-screen fixed canvas behind all content. Renders 60 animated particles in brand colors (`#a3a6ff`, `#53ddfc`, `#c180ff`). Draws connection lines between nearby particles. Resizes on window resize.

### `ScrollProgress.jsx`
Fixed 3px gradient bar at the very top of the viewport. Width updates on scroll based on `scrollY / (scrollHeight - innerHeight)`.

### `Toast.jsx`
Simple notification component. Receives `msg` and `visible` props. CSS class `.show` triggers opacity and transform transition.

---

## Custom Hooks

### `useReveal(dep)`
Uses `IntersectionObserver` to watch all `.reveal` elements in the current page. When an element enters the viewport, adds the `.visible` class with a staggered delay (80ms per element). Re-runs when `dep` array changes (e.g., on filter change in Work page).

### `useToast()`
Returns `{ msg, visible, showToast }`. Calling `showToast("message")` sets the message visible for 3.5 seconds then hides it automatically.

---

## Styling Approach

All styles are written in two places:

1. **`src/index.css`** — Global CSS with:
   - CSS custom properties (design tokens)
   - Keyframe animations (`float`, `marquee`, `fadeInUp`, `spin-slow`, etc.)
   - Utility classes (`.glass-panel`, `.grad-hero`, `.blob`, `.reveal`, `.card-hover`, etc.)
   - Form input base styles
   - Cursor, scroll progress, toast, and dock styles
   - Responsive media query helpers

2. **Inline styles in JSX** — Component-specific layout and spacing using JavaScript style objects. This avoids any external CSS framework dependency.

### Design Tokens (CSS Variables)

```css
--primary:        #a3a6ff   /* Indigo/lavender */
--secondary:      #53ddfc   /* Cyan */
--tertiary:       #c180ff   /* Purple */
--primary-fixed:  #9396ff
--primary-dim:    #6063ee
--surface:        #060e20   /* Deep navy background */
--on-surface:     #dee5ff   /* Light text */
--on-surface-variant: #a3aac4
--surface-container:        #0f1930
--surface-container-low:    #091328
--surface-container-high:   #141f38
--surface-container-highest: #192540
```

---

## Routing

Routing is handled by `react-router-dom` v7 using `BrowserRouter`. All routes are defined in `App.jsx`:

```
/           → Home.jsx
/work       → Work.jsx
/services   → Services.jsx
/process    → Process.jsx
/about      → About.jsx
/contact    → Contact.jsx
```

A `ScrollToTop` component inside `AppContent` listens to `pathname` changes and calls `window.scrollTo(0, 0)` on every navigation.

---

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

---

## Getting Started

```bash
# 1. Navigate to project folder
cd devlofox-react

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

---

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). The custom cursor is desktop-only and gracefully hidden on touch devices. The floating dock is hidden on screens below 768px via CSS media query.

---

## License

This project is for portfolio and demonstration purposes.
