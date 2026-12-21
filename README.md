# Northstar Studio — Business Landing Page

A responsive, zero-dependency business landing page built with clean **HTML, CSS, and vanilla JavaScript**. Ready to customize in minutes and host directly on **GitHub Pages**, Netlify, Vercel, or any static host.

## What's Included

- **Sticky Navigation Bar** with active section highlighting and a mobile drawer menu
- **Hero Section** with dual CTAs (*Book a Free Call* / *Request a Quote*), social proof strip, and a pure HTML/CSS/SVG performance showcase
- **Metrics Band** highlighting key outcomes
- **Services Grid** (6 customizable service cards with inline SVG icons)
- **Featured Work / Case Studies** with interactive case study modal breakdowns
- **How It Works** high-contrast dark 3-step process section
- **Pricing Packages** with an interactive *One-Time Project / Monthly Partner* toggle that pre-selects plans in the contact form
- **Testimonials** with ratings and monogram avatars
- **FAQ Accordion** with accessible ARIA attributes
- **Contact Section** with business details and a tabbed *Book a Call / Request a Quote* form with client-side validation
- **Newsletter Signup Band** with instant validation and confirmation message
- **Footer** with structured links, social icons, and auto-updating copyright year

## Files

- `index.html` — page structure, semantic markup, SEO/Open Graph tags, and placeholder copy
- `styles.css` — design tokens (`:root` variables), responsive layout, animations, and reduced-motion support
- `script.js` — interactive navigation, billing toggle, FAQ accordion, case study modal, and form validation

## Quick Customization

1. **Brand colors & fonts**: Update the `:root` variables at the top of `styles.css` (e.g., `--accent`, `--bg`, `--ink`, `--font-display`).
2. **Business name & copy**: Search `index.html` for `Northstar`, `hello@northstar.co`, `+1 (555) 019-2834`, and `Austin, TX`, then replace with your details.
3. **Case studies**: Edit the `CASE_STUDIES` object at the top of `script.js` to match your projects.
4. **Live form submissions**: The contact and newsletter forms currently display a client-side confirmation state (demo mode). To receive real emails, point `<form id="contact-form">` at a service like [Formspree](https://formspree.io), [Web3Forms](https://web3forms.com), or your own backend API using `fetch()`.

## Preview & Deploy

- **Local preview**: Open `index.html` in any browser, or run `python3 -m http.server 8000` and visit `http://localhost:8000`.
- **GitHub Pages**: In your repository go to **Settings → Pages**, choose branch `main` and folder `/ (root)`, and save.
