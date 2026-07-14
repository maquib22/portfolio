# Product Requirements Document
## Personal Portfolio — Md Aaquib Asrar (Akio)

**Version:** 1.0
**Date:** July 14, 2026
**Owner:** Md Aaquib Asrar
**Status:** Draft for review

---

## 1. Overview

A personal portfolio website for Md Aaquib Asrar (Akio), a Frontend Engineer with ~5 years of experience in React, TypeScript, Next.js, Angular, and Vue. The site's primary job is to convert visits from recruiters, hiring managers, and potential freelance clients into interview calls / project inquiries by proving senior-level frontend craft through the site itself — not just describing it in a resume.

The three reference sites supplied set the bar:

| Reference | What it does well | Relevance to this PRD |
|---|---|---|
| [Somya Jain — SignalIQ concept](https://www.somyajain.com/signaliq-concept) | Turns a single case study into an immersive, narrative, scroll-driven product story with data visualization and motion | Model for how the **case study / project detail pages** should feel — not a static screenshot dump |
| [Ryan Ritzenthaler](https://www.ryanritzenthaler.com/) | Clean services + project-grid structure, clear tech-stack tagging per project, strong information hierarchy | Model for the **project listing/grid** and **services/skills** structure |
| [FORN (Adrian Bratlann)](https://forn.dk/en) | Bold, kinetic typography, strong single-person brand voice, minimal chrome, high personality | Model for **hero section tone, typography confidence, and personal-brand voice** |

The synthesis: **Ryan's information architecture + Somya's case-study storytelling + FORN's typographic confidence**, tuned down slightly since Akio is a frontend engineer showcasing engineering craft, not a design studio.

---

## 2. Goals & Success Metrics

### Primary goals
1. Land senior/lead frontend interview callbacks (Akio's current top-of-mind priority).
2. Demonstrate depth in React/TypeScript/Next.js architecture, performance, and accessibility — not just list them as skills.
3. Showcase real, verifiable work (Eko Bharat Ventures, Accenture, Softobiz projects) alongside personal projects (LegalConnect, learning tools).

### Secondary goals
- Open a channel for freelance/consulting inquiries.
- Serve as a living proof-of-work artifact that can be updated after each new project or study milestone.

### Success metrics (post-launch)
- Recruiter/hiring-manager response rate after sharing the link.
- Average session duration on case study pages (target: >90s, showing people read, not bounce).
- Contact form / email submissions per month.
- Lighthouse scores: Performance ≥ 95, Accessibility 100, Best Practices 100, SEO ≥ 95 (this is itself part of the pitch — a frontend engineer's site should score near-perfect).

---

## 3. Target Audience

| Persona | What they're scanning for | Time budget |
|---|---|---|
| Recruiter / talent sourcer | Title, years of experience, stack match, notable companies, contact info | 10–20 seconds |
| Hiring manager / tech lead | Depth of specific projects, decision-making, code quality signals, architecture thinking | 2–5 minutes |
| Fellow engineer (referral source) | Whether the site itself is well-built (meta-proof) | Skims everything, checks source/perf |
| Potential freelance client | Outcomes delivered (speed, conversion, reliability), past client-facing work | 1–3 minutes |

---

## 4. Information Architecture

```
/                       Home (hero, quick intro, featured work, skills snapshot, CTA)
/work                   Full project grid (filterable by stack/type)
/work/[slug]            Individual case study (narrative, problem → approach → result)
/about                  Longer personal narrative, career path, working style, photo
/resume (or /resume.pdf) Downloadable/viewable resume
/contact                Contact form + direct email/LinkedIn/calendar link
```

Single-page-scroll variant is also viable (like FORN) if Akio prefers a punchier one-pager with anchors instead of separate routes — flagged as an open decision in Section 9.

---

## 5. Page-by-Page Requirements

### 5.1 Home
- **Hero**: Name, role ("Frontend Engineer"), one confident positioning line (not generic — something specific like FORN's "systems and development" framing, tuned to Akio's actual strength: e.g., "I build interfaces that hold up under real production load"). Subtle motion/typography treatment inspired by FORN, kept restrained.
- **Quick stats bar**: ~5 years experience · 3 companies · 15+ shipped products · current focus (Eko Bharat Ventures).
- **Featured work**: 3–4 top case studies as cards (à la Ritzenthaler), each tagged with stack (React, TS, Next.js, Tailwind, etc.), a one-line outcome, and a link to the full case study.
- **Skills snapshot**: Grouped by category (Frontend Languages, Frameworks, Tooling, AI-assisted workflow — Akio's resume already lists Lovable/Base44, which is a differentiator worth surfacing).
- **CTA**: Contact / view resume.

### 5.2 Work — Project Grid
- Card-based grid, filterable by stack or project type (Enterprise / Fintech / Personal / Internal Tools).
- Each card: thumbnail/screenshot, project name, one-line description, stack tags, completion period — directly modeled on Ritzenthaler's grid.
- Suggested entries pulled from resume + known personal work:
  - **EkoGlobal** (Eko Bharat Ventures) — global-market marketing site
  - **Agent Banking feature** (Eko Bharat Ventures) — admin tool for agent management
  - **Eko Connect**
  - **n8n news-aggregation automation** — worth its own card since it shows systems thinking beyond UI
  - **LegalConnect** (personal project, Vite + React + Node/Express)
  - **Innovation Leaderboard / AI Ideas Hub dashboard** (Vite + React + Tailwind + Recharts) — good technical-assignment showcase
  - Selected Softobiz/Accenture projects where NDAs allow (Kochava Search Ads Maven, e-Agent HealthCare, Stackways, etc.) — flag which are public-safe.

### 5.3 Work — Case Study Detail (`/work/[slug]`)
This is the highest-leverage page and should borrow most directly from the SignalIQ reference: a narrative structure, not a screenshot wall.

Recommended structure per case study:
1. **Context** — what the company/product does, Akio's role, timeline.
2. **The problem** — what was broken or missing (e.g., "agents had no self-serve way to update listings, ops team was manually processing requests").
3. **The approach** — technical decisions, architecture, trade-offs, why React/TS/specific libraries were chosen, performance or accessibility constraints handled.
4. **The build** — key screens/flows shown with real UI (screenshots, short screen-recordings, or embedded interactive demos where possible), annotated the way SignalIQ annotates its data visuals.
5. **The result** — measurable outcome (efficiency gained, latency improved, adoption numbers) or, where metrics aren't available, a qualitative outcome plus what Akio learned.
6. **Stack footer** — technologies used, links (live site, GitHub if public).

Where employer/client data is confidential (banking, fintech), follow SignalIQ's own pattern: anonymize or fictionalize sensitive data and say so explicitly (SignalIQ's footer states its data is fictional and anonymised — a directly reusable pattern for Akio's Eko/fintech work).

### 5.4 About
- Career narrative: Softobiz → Accenture → Eko Bharat Ventures, framed as a progression of scope (UI Developer → enterprise delivery → ownership of full products).
- Personal working style / what Akio is like to work with — leadership note from resume ("Led small teams, managed tasks") and culture involvement ("Member, Ministry of Fun") can humanize this section.
- Certifications and achievements (Google Agile/Foundations of PM, Encore Award, Star of the Project, etc.) as a compact credibility list, not a headline feature.
- Current learning focus (JS/React internals mastery, DSA) — signals growth mindset, relevant for senior-level interviews.

### 5.5 Resume
- One-click view/download of an up-to-date PDF resume.
- Should stay in sync with the site content (avoid contradicting dates/titles).

### 5.6 Contact
- Simple form (name, email, message) or direct `mailto:` + LinkedIn + phone, matching resume contact info.
- No unnecessary friction — recruiters should be able to reach out in one click.

---

## 6. Design Direction

- **Typography-led, not template-led.** All three references win primarily through type choices and confident whitespace, not decoration. Recommend one strong display typeface for headings + one clean, highly legible text face.
- **Restrained motion.** Borrow FORN's kinetic confidence and SignalIQ's scroll-triggered reveals, but keep it purposeful — motion should clarify hierarchy (e.g., stats counting up, case-study visuals animating in on scroll), not decorate for its own sake.
- **Dark or light theme**: open decision (Section 9) — FORN and Ritzenthaler both lean dark/neutral with high contrast; either works for an engineering-forward portfolio.
- **Data/system visuals as a signature motif**: Because Akio's real work touches fintech (Eko ICICI integration) and dashboards (Recharts leaderboard), a light version of SignalIQ's "data made visual" motif — clean charts, redacted/sanitized data snippets, system diagrams — could become Akio's own differentiator versus a generic dev portfolio.
- **Performance is part of the design spec.** Given the audience includes engineers checking the site's own quality, avoid heavy unoptimized media; prefer SVG/CSS-driven visuals and lazy-loaded images.

---

## 7. Technical Requirements

Given Akio's existing stack fluency:

| Area | Recommendation | Rationale |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Matches resume's strongest listed stack, gives SSG/ISR for fast, SEO-friendly pages |
| Styling | Tailwind CSS | Already a core skill; fast to iterate, matches reference sites' utility-driven builds |
| Animation | Framer Motion (or CSS scroll-timeline for lighter cases) | Needed for FORN/SignalIQ-style reveals without hurting performance |
| Content | MDX or a lightweight headless CMS (e.g., simple JSON/MDX files in-repo) for case studies | Keeps content editable without over-engineering; no need for a full CMS at this scale |
| Charts (for data-motif sections) | Recharts (already used in the Leaderboard assignment) | Reuse existing familiarity |
| Deployment | Vercel | Zero-friction with Next.js, free tier sufficient |
| Analytics | Lightweight, privacy-respecting (e.g., Vercel Analytics or Plausible) | Enough to track the success metrics in Section 2 without heavy tooling |
| Accessibility | WCAG 2.1 AA baseline | Directly demonstrates a stated resume skill ("accessible UIs") |

---

## 8. Content Checklist (what Akio needs to prepare)

- [ ] 3–5 case studies written in the narrative structure from Section 5.3 (start with EkoGlobal, Agent Banking feature, and one personal project — likely LegalConnect or the Leaderboard assignment, since those have the cleanest ownership story)
- [ ] Screenshots / short screen recordings for each project (sanitize any confidential fintech data per Section 5.3)
- [ ] Updated resume PDF matching the site
- [ ] Professional headshot or brand mark for the About page
- [ ] One-line positioning statement for the hero (this is worth workshopping separately — it's the single highest-impact sentence on the site)
- [ ] Confirmation on which Softobiz/Accenture projects are safe to name publicly

---

## 9. Open Decisions

1. **Single-page scroll vs. multi-page routed site** — one-pager reads punchier and is faster to build (closer to FORN); multi-page scales better as more case studies are added (closer to Ritzenthaler). Recommendation: multi-page, since Akio's project list will keep growing.
2. **Dark vs. light theme.**
3. **Tone of the hero line** — data/systems-engineer tone (closer to FORN) vs. warmer product-focused tone (closer to Ritzenthaler).
4. **Anonymization approach for fintech work** — mirror SignalIQ's explicit "data is fictional" disclosure pattern, or keep those projects to text-only descriptions without UI screenshots.

---

## 10. Milestones (suggested)

| Phase | Deliverable | Target |
|---|---|---|
| 1 | Content: finalize hero line, write 3 case studies, gather screenshots | Week 1–2 |
| 2 | Design: typography/color system, hero + home layout | Week 2–3 |
| 3 | Build: Next.js scaffold, home + work grid + one full case study page | Week 3–5 |
| 4 | Build: remaining case studies, about, resume, contact | Week 5–6 |
| 5 | Polish: motion pass, accessibility audit, performance audit | Week 6–7 |
| 6 | Launch + share with network / start attaching to interview outreach | Week 7 |

This can run in parallel with Akio's ongoing senior-interview prep — the case study writing itself doubles as strong interview-story material (STAR-format practice).

---

## 11. Out of Scope (v1)

- Blog / long-form writing section (can be added later if desired)
- CMS with non-technical editing UI (overkill for a single-owner portfolio)
- Multi-language support
- E-commerce or gated content
