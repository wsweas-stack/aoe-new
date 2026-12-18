# DECISIONS.md — Arab Orange Economy

1. **Brand colors:** The orange primary `#F45E08` is sampled from the uploaded brand artwork. In the December 18 refinement, the user explicitly approved navy (`#172D46`) and coordinated tones. The warm-paper token is `#FCF8F2`; all further shades are derived using `color-mix()`.
2. **Logo handling:** The supplied asset is a square logo poster/reference rather than the original transparent horizontal logo file named in DESIGN.md. It is preserved unmodified at `public/assets/brand-reference.webp`. The UI uses the exact company name and tagline as a text lockup rather than redrawing, stretching, recoloring, or cropping the artwork.
3. **Hero 3D:** Implemented a lazily loaded lightweight Canvas 2D Fibonacci sphere instead of Three.js. It caps DPR, halves points on mobile, responds to pointer movement, pauses outside the viewport and when the tab is hidden, and respects reduced motion.
4. **Slider:** Uses native horizontal scrolling and CSS scroll-snap rather than a slider dependency.
5. **Routing:** Uses a small pathname resolver and standard anchors to keep the runtime small. Static hosting rewrite files are included. Existing article URLs verified from the original site are retained where they were available.
6. **Motion:** Scroll reveals are handled with IntersectionObserver and run once per element. No heavy animation package is included.
7. **Imagery:** The supplied artwork is retained as a reference asset. The first revision used CSS visuals; the December 18 refinement replaces selected visuals with relevant Unsplash editorial photographs. Image sources and author credits are recorded in `IMAGE-CREDITS.md`.
8. **Forms:** Newsletter email validation and success feedback work client-side. No mailing-list provider endpoint or credentials were supplied, so sending subscriptions requires backend/provider integration.
9. **Themes:** All fourteen theme variations use the locked tokens and CSS `color-mix()` derivations. Manual light/dark control and system-preference mode are supported.
10. **Missing original data:** Statistics, partner logos, social profile URLs, testimonial avatars, and the ambiguous phone string are left as placeholders or shown exactly as present in the source; see CONTENT-TODO.md.
11. **About route:** The navigation item is specified in DESIGN.md, but its current live URL slug could not be confirmed through the public page extraction. `/من-نحن/` is the local route pending verification against the live site's menu link.
12. **Fonts:** Uses Alexandria for display headings and IBM Plex Sans Arabic for body copy, with system fallbacks. Google Fonts are preconnected and use `display=swap` through the provider stylesheet.
13. **Verification boundary:** The brand-color audit passed and all TypeScript/TSX files passed a syntax transpile check. A full TypeScript/Vite production build and Lighthouse run were not completed because npm dependency installation timed out in this environment; run `npm install` and `npm run build` in the deployment environment before publishing. No Lighthouse score or Core Web Vitals result is claimed.


## Refinement pass — December 18, 2026

- Kept the sampled brand orange (`#F45E08`) as the dominant signature and retained the original Arabic copy and navigation structure.
- Added navy (`#172D46`) as a complementary secondary color because the user explicitly approved navy and coordinated colors in the revision request. Warm paper (`#FCF8F2`) improves the reading surface; remaining shades are derived through `color-mix()`.
- Replaced abstract placeholder visuals in press, technology, culture, books, and events with relevant editorial photography from Unsplash. The images are illustrative only and are not implied to depict AOE, its partners, or actual company events. See `IMAGE-CREDITS.md`.
- Changed display/body type pairing to Alexandria + IBM Plex Sans Arabic; adjusted sizes by hierarchy and viewport instead of applying one size throughout.
- Preserved the four `1+` hero-stat placeholders from the source and improved the count-up reveal. No real metrics were invented.
- Rebuilt the contact block into an asymmetric navy contact panel. The source phone sequence is still shown as supplied because its order is unclear; no social-profile URLs were fabricated.
- Kept the existing reveal/slider/timeline/theme behavior and reduced imagery costs with responsive `srcset`, `sizes`, `auto=format`, and lazy loading below the fold.
