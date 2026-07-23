# Accredian Enterprise — Clone

A responsive recreation of the Accredian Enterprise landing page, built with Next.js (App Router) and Tailwind CSS.

**Live site:** [add your Vercel URL here]
**Repository:** [add your GitHub URL here]

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS
- **Language:** JavaScript (functional components + hooks)
- **Backend:** Next.js API Routes (`/api/lead`) for the lead capture form
- **Deployment:** Vercel

---

## Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/accredian-clone.git
   cd accredian-clone
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
src/
  app/
    page.js            → homepage, composes all sections
    layout.js           → wraps Navbar + Footer around every page
    globals.css          → global styles, smooth scroll behavior
    api/
      lead/route.js      → API route handling lead form submissions
  components/
    Navbar.js            → sticky nav with mobile hamburger menu
    Hero.js               → landing banner with CTA
    Programs.js           → programs section, maps over program data
    ProgramCard.js         → reusable card for a single program
    Testimonials.js        → testimonials section
    TestimonialCard.js      → reusable card for a single testimonial
    Stats.js                → key numbers/stats band
    LeadForm.js              → lead capture form with API integration
    Footer.js                 → site footer with link columns
  data/
    programs.js            → mock data for programs
    testimonials.js         → mock data for testimonials
    stats.js                 → mock data for stats
```

---

## Approach

I broke the build into independent, self-contained sections (Navbar, Hero, Programs, Testimonials, Stats, Lead Form, Footer) and built them one at a time rather than all at once, checking each in the browser before moving to the next.

For any section with repeating content (Programs, Testimonials, Stats), I separated:
1. **Data** — plain arrays of objects in `src/data/`, acting as a mock content source
2. **A reusable "unit" component** — takes a single item as a prop (e.g., `ProgramCard`, `TestimonialCard`)
3. **A section wrapper** — imports the data and unit component, and maps over the array to render the grid/list

This keeps content and presentation separate, and means adding a new program or testimonial later is just adding an object to an array — no JSX changes needed.

The layout is mobile-first throughout: base Tailwind classes target mobile, with `md:` and `lg:` breakpoints layering on desktop styles (e.g., `flex-col md:flex-row`, `grid-cols-1 md:grid-cols-3`).

Navigation between sections uses anchor links (`#programs`, `#testimonials`, `#contact`) matched to `id` attributes on each `<section>`, combined with `scroll-behavior: smooth` in global CSS.

### Lead Capture Form (Bonus)

The form is a client component (`"use client"`) using `useState` to manage form fields and submission status (idle/loading/success/error). On submit, it POSTs JSON to a Next.js API route at `src/app/api/lead/route.js`, which validates the payload and currently logs it server-side. This is structured so swapping the `console.log` for a real database write, email service, or CRM integration later is a small, isolated change.

---

## AI Usage

I used Claude throughout development, primarily as a pair-programmer for scaffolding components and explaining Next.js/Tailwind concepts I hadn't used before.

**Where AI helped:**
- Generating the initial structure and Tailwind classes for each component (Navbar, Hero, Programs, Testimonials, Stats, Footer, LeadForm)
- Explaining the App Router conventions I hadn't used before (e.g., how `app/api/.../route.js` maps to an API endpoint, why `useState` requires `"use client"`)
- Debugging build errors, including a copy-paste issue where `<a>` tags were silently stripped, and a case where a component file was saved empty on disk, causing a misleading "invalid element type" runtime error
- Guidance on deployment steps (GitHub push, Vercel import/config)

**What I modified or improved manually:**
- [Fill this in honestly based on your own edits — examples below, replace with what you actually changed]
- Adjusted section copy/wording to better match the target reference site
- Tweaked spacing, colors, and breakpoints after visually comparing against the live reference site
- Replaced the placeholder hero image with an actual image and configured `next/image` sizing
- Reviewed and manually traced through the API route and form submission logic to understand the request/response flow, rather than just pasting it in

---

## Improvements With More Time

- Replace mock data arrays with a real CMS or database (e.g., Sanity, Supabase) instead of hardcoded JS files
- Persist lead form submissions to a real database or send them via email instead of just logging server-side
- Add form validation feedback per-field (not just a generic error state)
- Add scroll-triggered animations (e.g., fade/slide-in on section entry) for closer visual parity with the reference site
- Add automated tests (component rendering, form submission) using something like Jest + React Testing Library
- Improve accessibility: audit color contrast, keyboard navigation through the mobile menu, and ARIA labeling
- Pull real logos/testimonial photos and optimize all images through `next/image` with proper `sizes` props
- Add a proper 404 page and loading states for slower network conditions