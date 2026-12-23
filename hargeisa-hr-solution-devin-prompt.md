# Build brief: Hargeisa HR Solution

You are a senior product designer and front-end engineer. Build a production-ready, mobile-first, single-page website for **Hargeisa HR Solution**, an HR solutions agency.

## 1. Facts (use only these)

- Founded: 2025
- Headquarters: Hargeisa, Somaliland
- CEO and Founder: Salma Mohamed Aidid

Do not invent statistics, client names or logos, testimonials, awards, team members, addresses, phone numbers or emails. Put unknown details in `content/site.ts`, marked `TODO`, and hide any section that has no real content.

## 2. How to work

1. Show a short plan and design tokens, then wait for approval.
2. Build one section at a time and commit after each.
3. Test at 360, 390, 768, 1024 and 1440 px before calling it done.

## 3. Stack

- Next.js (latest stable, App Router), TypeScript, Tailwind CSS (latest stable)
- Motion for interactions; native CSS for scroll effects
- `next/image`, `next/font`, Lucide icons
- All copy in `content/`, so it can be edited without touching components

## 4. Brand and design direction

The logo (`Hargeisa_HR_Solution_Logo.png`, transparent PNG, 2172x724) sets the brand. Use its colors only, plus neutrals.

| Token | Hex | Use |
|---|---|---|
| Midnight | `#001054` | Hero in dark theme, footer |
| Brand navy | `#011F71` | Headings, wordmark color |
| Royal blue | `#005BD8` | Primary buttons with white text, links |
| Bright blue | `#0088FB` | Gradients, focus rings, icons |
| Cyan | `#02ABF9` | Wave accents and highlights, never small text on white |
| Ice | `#EEF5FF` | Alternate sections |
| White | `#FFFFFF` | Base |
| Ink | `#0B1533` | Body text |

- Gradients run midnight to royal blue to cyan, echoing the logo's wave
- Type: Montserrat for headings (close to the logo lettering), Figtree for body
- Signature element: the logo's double wave. It draws as the visitor scrolls, carries section transitions and leads from the hero to the contact section. The gear and person shapes may support service icons; use them sparingly.
- Light and dark themes

### Logo rules

- Place the file in `public/brand/` and use it in the header and footer
- Never stretch, recolor the light-background version, or retype the wordmark
- The navy text disappears on dark backgrounds: there, show the logo on a white panel, and ask for an official white version
- At small widths keep the header logo at least 150 px wide and check legibility at 360 px
- Make favicon and app icons from the person-and-gear mark, cropped cleanly

## 5. Sections, in order

1. **Header:** official logo, anchor links, language switch, theme switch, full-screen mobile menu, scroll progress bar.
2. **Hero:** headline "The right people for Hargeisa's next chapter", two buttons ("Hire talent", "Find a job"), large photo.
3. **Two paths:** a toggle between "I'm an employer" and "I'm a job seeker" that changes the content below it.
4. **Services:** recruitment, executive search, HR consulting, payroll and HR administration, training and development, performance management, HR policy and compliance, outsourcing. Expandable rows. Mark all `TODO: confirm`.
5. **Industries:** telecom, banking and finance, NGOs, health, education, logistics, construction, hospitality. Swipeable on mobile.
6. **How we work:** a sticky scrolling timeline (understand, search, screen, interview, place, follow up).
7. **HR needs check:** a five-question quiz that recommends services and pre-fills the contact form.
8. **About:** the company story, mission and values.
9. **Founder:** Salma Mohamed Aidid, CEO and Founder. Use a monogram placeholder until a real photo is supplied. Never use a stock photo for her. Mark any quote `TODO: needs Salma's approval`.
10. **Open roles:** filterable list from `content/jobs.ts`. If empty, show "Send us your CV for future roles".
11. **FAQ:** accordion.
12. **Contact:** separate employer and candidate forms.
13. **Footer:** links, location, privacy notice.

## 6. Features

- English and Somali switch. Flag Somali text for review by a fluent speaker.
- Forms: validation, spam honeypot, rate limit, consent checkbox, clear success and error states.
- Send forms through a Next.js route handler using Resend. Keys go in environment variables.
- CV upload: PDF or DOCX, 4 MB maximum, checked on the server, emailed and not stored publicly.
- WhatsApp button, shown only once a number is supplied.
- Installable web app manifest.

## 7. Motion (mobile performance first)

- Scroll-driven CSS (`animation-timeline: view()` and `scroll()`) for the progress bar, brand wave and image reveals
- View Transitions for the employer/job seeker toggle, theme switch and job filters
- `@starting-style` for menu and dialog entrances
- Give each section transition a purpose: a wave-shaped wipe into Services, a stacked panel in How we work, a color shift into Contact. Do not fade-and-slide everything.
- Wrap newer features in `@supports` so content stays visible without them
- Respect `prefers-reduced-motion`
- Animate only `transform`, `opacity` and `clip-path`

## 8. Images

- Source from Unsplash, Pexels or Wikimedia Commons, checking each license
- Prefer real photos of Hargeisa and of Somali or East African professionals. Do not caption a photo as Hargeisa unless the source confirms it.
- Do not present stock models as staff or clients
- Download into `public/images`, convert to AVIF or WebP, write alt text
- Record source, author and license in `CREDITS.md`

## 9. Quality bar

- Lighthouse mobile: 90+ performance, 95+ accessibility, SEO and best practices
- WCAG 2.2 AA contrast, keyboard navigation, visible focus, 44 px touch targets
- Metadata, Open Graph image, sitemap, robots, Organization structured data
- No horizontal scroll at 360 px
- `npm run build` and lint pass with no errors

## 10. Publish

1. Add `.gitignore`, `.env.example` and `README.md`. Never commit secrets.
2. Push to a new GitHub repository, `hargeisa-hr-solution`.
3. Import it into Vercel, add the environment variables and deploy.
4. Test both forms on the live URL.
