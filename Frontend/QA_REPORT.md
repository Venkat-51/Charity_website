# QA Report — RISE Foundation UK Frontend

**Project:** `Frontend/` (Astro 5 + React 19 + Tailwind CSS 3)  
**Date:** 2026-12-03  
**Overall Status:** **PASS** (All automated build, typecheck, link, asset, and external image checks passed with 0 errors)

---

## 1. Executive Summary

| Check Category | Scope | Result | Details |
| :--- | :--- | :--- | :--- |
| TypeScript Type Check | `npx tsc --noEmit` | **PASS** | Exit code `0`, 0 errors |
| Production Build | `npm run build` | **PASS** | Exit code `0`, 9 static pages + React client islands built in 3.26s |
| Static Routes | `dist/` output | **PASS** | 9/9 routes generated (`0` missing) |
| Local Assets | `public/` → `dist/` | **PASS** | `tree.png` and `logo.jpeg` present (`0` missing) |
| Internal Link Integrity | All `href="/..."` in `dist/*.html` | **PASS** | `0` broken internal links |
| AI / Stock Image Audit | `Frontend/src/` | **PASS** | `0` `lh3.googleusercontent.com` or `unsplash.com` URLs remaining |
| External Image Reachability | HTTP `HEAD` on `risefoundationuk.com` | **PASS** | `33/33` unique image URLs returned `200 OK` (`0` failed) |

---

## 2. Build & Type Verification

### TypeScript (`npx tsc --noEmit`)
- **Result:** Exit code `0` (`TSC_EXIT=0`).
- All `.tsx` React islands, `.ts` data modules, and `tsconfig.json` strict settings compiled cleanly.

### Astro Production Build (`npm run build`)
- **Result:** Exit code `0` (`BUILD_EXIT=0`, completed in `3.26s`).
- **Static Pages Generated (9/9):**
  - `/` (`index.html`)
  - `/about-us/` (`about-us/index.html`)
  - `/committee/` (`committee/index.html`)
  - `/programmes/` (`programmes/index.html`)
  - `/rise-careers/` (`rise-careers/index.html`)
  - `/resources/` (`resources/index.html`)
  - `/gallery/` (`gallery/index.html`)
  - `/contact/` (`contact/index.html`)
  - `/donate/` (`donate/index.html`)
- **React Client Islands Bundled:**
  - `HeaderControls` (Mobile navigation drawer & `Cmd/Ctrl+K` quick search modal)
  - `CommitteeDirectory` (Role filters & member biography modal)
  - `CareerRegistration` (Student/Parent & Career Stall Volunteer tabs)
  - `CareersFaq` (Expandable FAQ accordion)
  - `ResourcesManager` (`RF-APP-2026` document preview modal & download toast)
  - `CommunityGallery` (Category filters, live counter, & keyboard-navigable lightbox)
  - `ContactForm` (Enquiry Topic `<select>` dropdown & submission alert)
  - `DonationWidget` (One-Off / Monthly toggle, preset tiers, custom amount, +25% Gift Aid calculator)

---

## 3. Asset, Link & Image Integrity

- **Local Branding & Favicon Assets:**
  - Verified `/tree.png` (header emblem, footer emblem, and `<link rel="icon" type="image/png" href="/tree.png" />` in [BaseLayout.astro](file:///c:/Users/acer/OneDrive/Desktop/Charity%20Website/Frontend/src/layouts/BaseLayout.astro#L25)) and `/logo.jpeg` exist in `dist/`.
- **Internal Navigation & Anchor Links:**
  - Scanned all generated HTML files in `dist/` — `0` broken internal links.
- **Authentic Photography Verification:**
  - Verified `0` AI-generated (`lh3.googleusercontent.com`) or stock (`unsplash.com`) URLs remain in `Frontend/src/`.
  - Executed live HTTP `HEAD` checks against all **33** unique `https://risefoundationuk.com/wp-content/uploads/...` image URLs referenced across the site: **33/33 returned HTTP `200 OK`**.

---

## 4. Feature & Responsive UI Coverage (Code Audit)

- **Header & Mobile Drawer** ([Header.astro](file:///c:/Users/acer/OneDrive/Desktop/Charity%20Website/Frontend/src/components/common/Header.astro), [HeaderControls.tsx](file:///c:/Users/acer/OneDrive/Desktop/Charity%20Website/Frontend/src/components/common/HeaderControls.tsx)):
  - Sticky header (`sticky top-0`) with single-line mobile utility bar, responsive `tree.png` + `logo.jpeg` placement, and scrollable mobile drawer anchored to `top-full`.
- **Homepage Hero** ([index.astro](file:///c:/Users/acer/OneDrive/Desktop/Charity%20Website/Frontend/src/pages/index.astro)):
  - Headline: *"Empowering Communities. Building Healthier Futures."*
  - Authentic RISE Foundation community group photograph (`DSC_0943-1024x683.jpg`), floating `500+` impact card, `Get Involved` and `Explore Our Programmes` CTAs.
- **Donate Page** ([donate.astro](file:///c:/Users/acer/OneDrive/Desktop/Charity%20Website/Frontend/src/pages/donate.astro), [DonationWidget.tsx](file:///c:/Users/acer/OneDrive/Desktop/Charity%20Website/Frontend/src/components/donate/DonationWidget.tsx)):
  - Linked from header, footer, and search index; connects to RISE Foundation UK's official PayPal/Card donation button (`SY9527V3F76EA`).
- **Contact Form** ([ContactForm.tsx](file:///c:/Users/acer/OneDrive/Desktop/Charity%20Website/Frontend/src/components/contact/ContactForm.tsx)):
  - Uses an accessible `<select>` dropdown for **Enquiry Topic** with 6 options.

---

## 5. Notes & Recommendations

1. **Form Submissions (Static Site):** The forms in `ContactForm.tsx` and `CareerRegistration.tsx` currently handle submission client-side with confirmation UI. When deploying to production, connect them to a backend endpoint, Astro Server Action, or form service (e.g., Formspree / Web3Forms / Netlify Forms) if email delivery is required without `mailto:`.
2. **Visual Browser Spot-Check:** Automated build, typecheck, link, and image HTTP checks all passed. For final sign-off, run `npm run preview` in `Frontend/` and spot-check interactive modals and mobile breakpoints (`375px`, `768px`, `1280px`) in a browser.
