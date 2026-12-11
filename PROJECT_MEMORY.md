# SUN PUBLIC SCHOOL — MASTER PROJECT MEMORY & ARCHITECTURE
> **Single Source of Truth (SSOT)** for AI Coding Assistants & Developers.
> **DO NOT Re-Read All Source Files**: Consult this memory document first to understand project state, architectural conventions, file locations, design tokens, and completed milestones.

---

## 1. Institutional Identity & Metadata
* **School Name**: SUN PUBLIC SCHOOL
* **Affiliation**: Central Board of Secondary Education (CBSE), New Delhi
* **Affiliation Number**: `3330215` (Senior Secondary Level, Nursery to Class 12)
* **School Code**: `15250`
* **Managing Society**: Holistic Foundation Bhilai (Reg. No. `1045`)
* **Campus Location**: Lake View Road, Chandkhuri, Durg, Chhattisgarh — `491001`
* **Streams Offered**: Science (PCM / PCB), Commerce, Humanities / Arts
* **Academic Session**: 2026–2027
* **Contact Helplines**:
  * Admissions: `78982-11111` / `91091-86601`
  * Hostel & Transport Desk: `91091-86607`
  * Official Email: `sunpublicschooldurg@gmail.com`
  * Website: `http://localhost:5173/` (Vite local development)

---

## 2. Core Design System & UI Rules (CRITICAL FOR ALL AGENTS)

### Rule A: Screen Width & Padding Alignment (Strict)
* **Container Standard**: `w-full max-w-[1600px] mx-auto px-6 sm:px-10`
* **Never use `max-w-7xl` (1280px)** for main content or sections: On high-resolution displays (e.g. 1707px), `max-w-7xl` produces awkward ~213px gutters on the left and right that misalign with the header.
* **Header and Body Harmony**: The left edge of all section titles, badges, breadcrumbs, and grids MUST align directly with the `SUN PUBLIC SCHOOL` logo in the navigation header.

### Rule B: Humanized 3-Color Palette (+ White Base) — Strictly Zero Gradients
The website must look prestigious, humanized, and happy (tailored for a school).
1. **Base Color**:
   * Pure White (`#FFFFFF`, `bg-white`)
   * Soft Institutional Off-White (`#F8FAFC`, `bg-slate-50/70`) for alternating sections and subtle card backgrounds.
2. **Primary (Blue)**:
   * **Deep Royal Scholastic Blue**: `#0F294A` / `bg-blue-900` / `hover:bg-blue-800` (used for main brand text, primary action buttons, dark banners, and footers).
   * **Cheerful School Sky Blue**: `#0284C7` / `#0EA5E9` (`bg-sky-50`, `text-sky-900`, `border-sky-200`, `text-sky-700`) for joyful, welcoming student badges, tabs, and informational highlights.
3. **Tertiary Accent (Sunshine Warmth)**:
   * **Warm Marigold / Golden Amber**: `#D97706` / `bg-amber-500` / `hover:bg-amber-600` for subtle notification tags, medals, and high-priority action alerts.
4. **STRICT PROHIBITION ON GRADIENTS**:
   * **NO** `bg-gradient-to-r` or `bg-gradient-to-b` on buttons, cards, or hero text.
   * **NO** `bg-clip-text text-transparent` rainbow headlines.
   * All buttons must be **SOLID** colors (`bg-blue-900 hover:bg-blue-800 text-white font-bold`, or `bg-white border text-slate-800`).

### Rule C: Zero Over-Animation
* **NO** `animate-ping` on status dots (use a clean static dot `<span className="inline-block w-2 h-2 rounded-full bg-blue-600" />`).
* **NO** `animate-bounce` on notification bells.
* **NO** flying balloon navigation tags or flashing banners.
* Micro-interactions are limited to crisp CSS transitions (`transition-colors duration-200`, gentle hover `scale-105` on images).

### Rule D: Header Brand Identity
* Single clean line: `SUN PUBLIC SCHOOL` in bold, modern typography next to the official 40px emblem (`/LOGO.webp`).
* Dropdown navigation:
  * **Academics** dropdown (Academic Continuum, Academic Calendar PDF, Prescribed Booklist PDF).
  * **Campus Life** dropdown (Campus & Facilities, Hostel & Day Boarding, The Four Houses).
  * Standalone links: Home, About Us, Admissions, Mandatory Disclosures, Contact.
  * Right CTA button: Solid `bg-blue-900 hover:bg-blue-800 text-white` (`Apply for 2026–27`).

---

## 3. Technology Stack & Running Environment
* **Runtime / Bundler**: Vite 6.4.1 + React 19 + TypeScript (Strict Mode)
* **Styling**: Tailwind CSS v3.4 + Tailwind Animate + PostCSS
* **Routing**: `react-router-dom` v7 with `ScrollToTop` helper
* **Icons**: `lucide-react` (SVG only, strictly no emojis)
* **Animation**: `framer-motion` (clean layout transitions) + `gsap` (hero entrance)
* **Active Dev Daemon**: `npm run dev` running on `http://localhost:5173/`
* **Build Verification Command**: `npx tsc --noEmit && npm run build`

---

## 4. Complete Project File Map

### Directory Structure Overview
```
d:\Sun Public School\Sun Scroll\
├── PROJECT_MEMORY.md           <-- THIS MEMORY FILE (Consult first)
├── PROJECT_RULES.md            <-- GSD Protocol reference
├── index.html                  <-- Root HTML with SEO meta tags & favicon
├── package.json                <-- Dependencies & build scripts
├── tailwind.config.js          <-- Custom colors (navy, sun, paper)
├── tsconfig.json               <-- TypeScript configuration
├── vite.config.ts              <-- Vite configuration
│
├── public/
│   ├── LOGO.webp               <-- Primary official school emblem
│   ├── favicon.ico             <-- Browser favicon
│   ├── assets/images/          <-- 10 high-resolution real school photos
│   └── documents/              <-- 26 official stamped CBSE & Gov PDFs
│
└── src/
    ├── App.tsx                 <-- Global router & layout coordinator
    ├── main.tsx                <-- Application entry point
    ├── index.css               <-- Base Tailwind styles & typography
    │
    ├── data/                   <-- Centralized structured data (SSOT)
    │   ├── schoolInfo.ts       <-- Affiliation, contact, leaders, houses, motto
    │   ├── feeStructure.ts     <-- Class-wise fees & 6-installment schedule
    │   └── documentsData.ts    <-- Registry of all 26 official PDFs
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.tsx      <-- Header with smart dropdowns & solid CTA
    │   │   ├── Footer.tsx      <-- Comprehensive institutional footer
    │   │   └── ScrollToTop.tsx <-- Auto-scroll to top on route change
    │   │
    │   ├── sections/
    │   │   ├── Hero.tsx                  <-- Cinematic stage with 5 perspective tabs
    │   │   ├── AnnouncementBar.tsx       <-- Live session 2026-27 notice ticker
    │   │   ├── AboutNarrative.tsx        <-- Welcome & pedagogical philosophy
    │   │   ├── FacilitiesBento.tsx       <-- 6-card bento grid (labs, bus, sports)
    │   │   ├── TopPerformers.tsx         <-- CBSE board toppers & competition stars
    │   │   ├── NoticeAndDownloads.tsx    <-- Notice board + 1-click verified PDFs
    │   │   ├── Houses.tsx                <-- Tagore, Shivaji, Ashoka, Raman fraternity
    │   │   ├── FacilitiesGallery.tsx     <-- Categorized photo gallery with preview
    │   │   ├── ManagementSpeaks.tsx      <-- Patron, Chairman, Principal, Director
    │   │   ├── InlineAdmissionEnquiry.tsx<-- Interactive homepage enquiry form
    │   │   ├── FourPillars.tsx           <-- 4 pillars of holistic education
    │   │   ├── HostelTransport.tsx       <-- Detailed residential care & bus transit
    │   │   ├── FeeTransparency.tsx       <-- Class-wise fees & payment dates
    │   │   ├── Admissions.tsx            <-- 4-step clear enrollment process
    │   │   ├── ContactLocation.tsx       <-- Campus map, helplines & contact form
    │   │   └── Preloader.tsx             <-- Fast 1-second entrance preloader
    │   │
    │   └── ui/
    │       ├── TourModal.tsx             <-- Book in-person campus visit dialog
    │       ├── DocumentModal.tsx         <-- In-browser PDF preview modal
    │       └── sticky-content-wrapper.tsx<-- 21st.dev interactive showcase
    │
    └── pages/
        ├── HomePage.tsx        <-- Full institutional homepage flow
        ├── AboutPage.tsx       <-- Vision, mission, leadership, pillars
        ├── AcademicsPage.tsx   <-- Nursery to 12th continuum & booklists
        ├── AdmissionsPage.tsx  <-- Age criteria, form, fee schedules
        ├── FacilitiesPage.tsx  <-- Campus estate, labs, sports, safety NOCs
        ├── HostelPage.tsx      <-- Day boarding, residential schedule, meals
        ├── HousesPage.tsx      <-- 4 Houses, student council leadership
        ├── DisclosuresPage.tsx <-- All 26 CBSE Appendix-IX stamped records
        └── ContactPage.tsx     <-- Campus map, departmental desks, contacts
```

---

## 5. Complete Registry of Official Stamped Documents
All documents are stored under `public/documents/` and registered in `src/data/documentsData.ts` (25 singular, verified, non-duplicate records):

| # | Document Title | File Name | Category | Authority & Status |
|---|---|---|---|---|
| 01 | CBSE Senior Secondary Affiliation Extension Grant Letter | `cbse-affiliation-certificate.pdf` | mandatory | CBSE New Delhi (SARAS 5.0, Valid 2025–2030) |
| 02 | State Government No Objection Certificate (NOC) | `state-noc-certificate.pdf` | mandatory | School Education Dept, Govt. of Chhattisgarh |
| 03 | Building Safety & Structural Stability Certificate | `building-safety-certificate.pdf` | mandatory | PWD Div-Durg (G+3 Block, Valid to 31/03/2027) |
| 04 | Fire Safety Certificate & Annual Renewal NOC 2026–27 | `fire-safety-certificate-2026.pdf` | mandatory | HQ Fire & Emergency Services CG (Renewed 29/09/2026) |
| 05 | Safe Drinking Water, Health & Sanitary Certificate | `water-health-sanitation-certificate.pdf` | mandatory | PHED Div-Durg (TC 7502, Tested Sept 2026) |
| 06 | Student Enrollment Strength (Session 2026–27) | `enrollment-strength-2026-27.pdf` | mandatory | Sun Public School Admin (541 Enrolled Scholars) |
| 07 | Certificate of Land (9,930 Sq. Meters Title Deed) | `land-certificate.pdf` | mandatory | Revenue Authority / Atirikt Tehsildar Durg |
| 08 | RTE Recognition Certificate (Right to Education Act) | `rte-recognition-certificate.pdf` | mandatory | District Education Officer (DEO) Durg (2026–2029) |
| 09 | Principal Self-Certification Proforma (Appendix IX) | `self-certification-proforma.pdf` | mandatory | Principal Mrs. Farhina Qazi (Renewed Sept 2026) |
| 10 | Non-Proprietary Character & Non-Profit Affidavit | `non-proprietary-affidavit.pdf` | mandatory | First Class Executive Magistrate / Notary Durg |
| 11 | Annual Academic & Examination Calendar (2026–27) | `academic-calendar-2026-27.pdf` | academic | Academic Planning Council, Sun Public School |
| 12 | Co-Curricular & Sports Activity Planner (2026–27) | `academic-activity-planner.pdf` | academic | Student Welfare & Activity Council |
| 13 | List of Prescribed NCERT Textbooks (Nursery to 12th) | `book-list-2026-27.pdf` | academic | Academic Council (Non-Commercial Declaration) |
| 14 | Class-Wise Approved Fee Structure (2026–27) | `fees-structure-2026-27.pdf` | admissions | School Management Committee (6 Installments) |
| 15 | School Management Committee (SMC) Roster 2026–27 | `smc-members-2026-27.pdf` | governance | School Management Committee (Tenure 2025–27) |
| 16 | Parents Teachers Association (PTA) Directory | `pta-members-list.pdf` | governance | PTA General Assembly, Sun Public School |
| 17 | Holistic Foundation Society Registration Certificate | `society-registration-certificate.pdf` | governance | Registrar of Firms & Societies, CG (Reg. 13053) |
| 18 | Annual Financial Audit Report (FAR) & Balance Sheet | `auditors-financial-report.pdf` | governance | SMR & Co., Chartered Accountants, Bhilai |
| 19 | Comprehensive Infrastructure & Facilities Report | `infrastructure-information.pdf` | infrastructure | Campus Engineering Cell (18 Classrooms, 6 Labs) |
| 20 | School Bus Transport Fitness & Safety Certificate | `transport-safety-certificate.pdf` | infrastructure | Regional Transport Office (RTO) / Fleet Desk |
| 21 | Standard Transfer Certificate (TC) Proforma | `transfer-certificate-format.pdf` | admissions | CBSE Administrative Wing Specimen Format |
| 22 | Transfer Certificate (TC) Issuance Register 2026 | `transfer-certificate-record.pdf` | admissions | Principal & Examination Office (20-Page Ledger) |
| 23 | Comprehensive Student Safety & Security Guidelines | `school-safety-guidelines.pdf` | academic | Institutional Safety Committee (Disaster Norms) |
| 24 | Brief Institutional Profile & Educational Mission | `brief-introduction-school.pdf` | academic | Administration Office (Founded 2011) |
| 25 | Institutional Mission, Vision, Motto & Core Values | `institutional-mission-vision-ethos.pdf` | academic | Holistic Foundation & Academic Advisory Board |

---

## 6. Route & Navigation Map

| Path | Component / Page | Purpose |
|---|---|---|
| `/` | `src/pages/HomePage.tsx` | Full institutional flow (Hero, Bento, Performers, Notices, Sticky, Houses, Leadership, Form) |
| `/about` | `src/pages/AboutPage.tsx` | Heritage, Vision/Mission/Values, Principal message, 4 Pillars |
| `/academics` | `src/pages/AcademicsPage.tsx` | Nursery to 12th continuum (tabs), foundation coaching, downloads |
| `/admissions` | `src/pages/AdmissionsPage.tsx` | 4-step process, age criteria, instant inquiry form, fee schedule |
| `/facilities` | `src/pages/FacilitiesPage.tsx` | Categorized campus facilities, lightbox preview, safety NOC cards |
| `/hostel` | `src/pages/HostelPage.tsx` | Day boarding, residential dorms, daily 6 AM-10 PM routine, warden contact |
| `/houses` | `src/pages/HousesPage.tsx` | Four Houses (Tagore, Shivaji, Ashoka, Raman), student council council |
| `/disclosures` | `src/pages/DisclosuresPage.tsx` | Appendix-IX compliance tables, search/filter for all 26 PDFs, fee schedule |
| `/contact` | `src/pages/ContactPage.tsx` | Interactive inquiry form, departmental helplines, Google Maps link |
| `/gallery` | `src/pages/GalleryPage.tsx` | Visual photographic tour of campus, labs, sports, cultural events & celebrations |
| `/admin` | `src/pages/AdminPage.tsx` | Secure management console: Gallery studio, Mandatory docs, Inquiries inbox, Notices, Settings |

---

## 7. Status of Completed Tasks
* [x] Migrated project from subfolder `img/` to root `d:\Sun Public School\Sun Scroll\`.
* [x] Generated official PDFs from Word documents (`.docx`) using Python PyMuPDF.
* [x] Created multi-page routing with `react-router-dom` across 9 distinct pages.
* [x] Built competitor section parity (6-card Facilities Bento, Top Performers, Notice & Downloads, Leadership Speaks, Inline Form).
* [x] Simplified Header: Single clean line `SUN PUBLIC SCHOOL`, dropdowns for Academics and Campus Life, solid CTA button without clipping.
* [x] Updated container widths to `w-full max-w-[1600px] mx-auto px-6 sm:px-10` on FacilitiesPage, Hero, AnnouncementBar, AboutNarrative, FacilitiesBento, TopPerformers, NoticeAndDownloads, StickyContentWrapper, Houses, FacilitiesGallery, ManagementSpeaks, InlineAdmissionEnquiry, ContactLocation, Footer, AboutPage, and AcademicsPage.
* [x] Eradicated button gradients, replacing them with solid royal blue (`bg-blue-900 hover:bg-blue-800 text-white`) and warm amber.
* [x] Removed disruptive animations (`animate-ping`, `animate-bounce`).
* [x] Overhauled Hero Section: Redesigned from a bloated, AI-template stacked layout into a humanized, senior-level 2-column editorial stage that fits within initial viewport height.
* [x] Eliminated excessive vertical spacing and redundant stacked cards at the bottom of the hero, integrating key metrics directly into an authentic in-line trust strip.
* [x] Fixed Navbar vs Body alignment: Moved `px-6 sm:px-10` to the inner `max-w-[1600px]` container in `Navbar.tsx` so the header logo and hero content align to the exact same pixel boundaries on wide screens (1707px+).
* [x] Calibrated section vertical paddings and margins across all homepage and interior components (reduced from bloated `py-24 md:py-32` / `py-20 lg:py-28` to balanced `py-12 lg:py-16`), completely eliminating the massive white voids between adjacent sections.
* [x] Added `paper` color tokens to `tailwind.config.js` for consistent institutional off-white surfaces (`paper-50` through `paper-300`).
* [x] Built dedicated Public Gallery Page (`/gallery`) with category filters, bento/masonry layout, full-screen lightbox, and integrated into the Navbar Campus Life dropdown.
* [x] Built modern, ethical Admin Panel (`/admin`) with credential authentication (`admin` / `sunpublic2026`), collapsible sidebar, Dashboard overview, Gallery studio with reordering & pattern controls, Mandatory Documents manager, Admission Inquiries inbox with CSV export, Announcements/Notices manager, and full JSON data backup/restore engine.
* [x] Removed standalone "Gallery" link from Desktop Header navbar (it remains correctly placed inside the "Campus Life" dropdown).
* [x] Fixed mobile and tablet hamburger navigation scrolling: Re-architected mobile drawer with `absolute top-full left-0 right-0 max-h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain pb-16`, added `data-lenis-prevent="true"` to prevent smooth-scroll hijacking, and locked body scroll during open state so the entire list + all 3 action buttons at the bottom are 100% visible and scrollable.
* [x] Eliminated duplicate photo section (`FacilitiesGallery`) on Homepage: HomePage now flows seamlessly from Hero -> Bento -> Performers -> Notices -> 21st.dev Showcase -> Houses -> Management Speaks -> Enquiry Form -> Location Desk.
* [x] Fixed `/admin` route on production hosting: Configured high-priority `.htaccess` rewriting `^admin/?$` to `index.html` before any directory checks (avoiding Apache mod_dir 301 loops and 403 Forbidden), added `DirectoryIndex index.html index.php`, created static route fallbacks (`dist/admin/index.html`, `dist/admin.html`, `dist/404.html`), added `_redirects` and `vercel.json`, and added `<base href="/" />` to prevent asset path resolution failures.
* [x] Comprehensive visual testing performed using headless browser across desktop, tablet, and mobile viewports with full image verification.
* [x] TypeScript check passing (`tsc`) and final deployment packages generated: `sun-public-school-final-production.zip`, `deploy.zip`, `sun-public-school-deploy.zip` (~45.39 MB).
* [x] TypeScript compiler check passing with 0 errors (`npx tsc --noEmit` & `npm run build`).

---

## 8. Ongoing / Future AI Instructions
When any AI model works on this project:
1. **Always read `PROJECT_MEMORY.md` first**: Do not traverse and load dozens of files unnecessarily.
2. **Never change the container width** to `max-w-7xl` or any smaller arbitrary width. Main containers must always remain `w-full max-w-[1600px] mx-auto px-6 sm:px-10`.
3. **Never introduce gradients** (`bg-gradient-to-r` or `from-... to-...`) to buttons, cards, or hero text.
4. **Never introduce cartoonish emojis** in headers, badges, or buttons. Use Lucide SVG icons only.
5. **Always verify build**: Run `npx tsc --noEmit && npm run build` before reporting completion.
