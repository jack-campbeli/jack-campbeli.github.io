# Career portfolio redesign

This document records the implemented career portfolio redesign described in `PRODUCT.md` and `docs/portfolio-update.md`. Its scope is this redesign and the current React/CSS source. It is not a silent replacement of the incumbent root `design.md`, which remains untouched. That legacy document includes outdated light-only guidance and old homepage metadata, principles-card, and navigation-card patterns. The architecture summary in `AGENTS.md` also retains some older homepage wording.

## Purpose and content

The site introduces Jack through his progression from municipal engineering automation to healthcare data engineering. It serves hiring managers, collaborators, and people exploring his work, with direct paths to his resume and contact links. First-person writing, a real portrait, substantive selected work, and a compact career chronology carry the page. Describe only approved public work; do not introduce customer identities, deal values, internal repository names, algorithms, schemas, implementation details, or invented interests.

## Typography, color, and dimensions

The font stack is `'Manrope', 'Avenir Next', 'Segoe UI', sans-serif`. Body text is 16px with 1.65 line height. The homepage headline uses `clamp(2.4rem, 4.8vw, 3.8rem)`, 1.08 line height, and a 17ch maximum width. Main case-study paragraphs have a 67ch maximum width. Inline links in main paragraphs and lists are underlined, with a 0.2em underline offset.

The light theme uses warm paper: background `#fbf7f2`, surface `#fffdf9`, soft surface `#f5ede2`, text `#233136`, muted text `#5f6d71`, terracotta accent `#c75d35` and stronger accent `#9d4324`, and link blue `#2b6f8b`. The dark theme uses ink: background `#12181b`, surface `#182126`, soft surface `#223038`, text `#edf1ee`, muted text `#a8b6b8`, accent `#de845f` and stronger accent `#f0b090`, and links `#88bfd6`.

Primary actions use paired foreground/background tokens in both themes. Light: `--color-cta-bg: #233136`, `--color-cta-text: #fffdf9`, hover background `#182124`. Dark: background `#edf1ee`, text `#12181b`, hover background `#ffffff`. The header monogram uses the original warm gradient, with dark lettering in dark mode for contrast.

The shared wrapper is 1120px maximum, including its padding under global border-box sizing. Horizontal padding is `clamp(18px, 4vw, 32px)`. Narrow content is 760px maximum. Section gaps use `clamp(24px, 4vw, 40px)` and larger page-shell gaps use `clamp(32px, 5.5vw, 56px)`. Radius tokens are 16px small, 24px medium, and 30px large. Some existing controls retain pill radii, and the About portrait computes a 34px radius; the tokens are not a claim that every corner is identical. Shared section cards have a subtle border, a soft shadow, and 16–22px of padding. Nested resume entries and project cards use 14–18px. Existing shadow tokens and Firefox-specific fallbacks remain in source.

The complete CSS custom-property values, including dark overrides, are recorded directly from `src/styles/variables.css` in `.impeccable/design.json`.

## Page composition

Home starts with a two-column introduction in a rounded card and a 280px portrait column. The existing portrait is displayed at 4:5 with the medium radius and a visible name/role caption. “Explore my work” is a pill-shaped primary action with a 44px minimum height; the adjacent resume link uses the outlined pill style.

Selected work consists of three rounded case-study cards. Each desktop row places context and a title beside a short description of the work, using 0.8fr/1.2fr columns. These are articles, not full-card link targets. A compact tools line follows. The career chronology sits in one shared section card. Three smaller linked projects follow in a three-column grid, then a simple contact invitation.

About pairs the same portrait with career context, education, and resume/contact links. Its lower sections describe actual creative and teaching work rather than generic values or invented interests. Resume retains its section-card layout, full experience and education, educational links, skills, and downloadable sanitized PDF. Apps and Desktop Please retain their existing setup, support, and privacy paths.

## Responsive layout and interaction

At 760px and below, Home's introduction, section introduction, case-study rows, chronology, and other-project grid become single-column layouts. The portrait remains at most 280px. Resume also stacks at 760px. Other retained breakpoints are 860px for About, 780px for the header's hamburger navigation, 640px for the compact header with its contact CTA hidden, and 720px for the shared page-title line height. The body has a 320px minimum width.

The header has a pill-shaped surfaced container that uses a 28px radius on narrow screens, route links, theme control, and desktop contact action. A sticky inner wrapper is constrained by the existing header rail; do not describe it as a viewport-persistent overlay. The mobile menu uses an expanded-state button and closes after pathname changes. Footer contact and profile links remain.

Theme initialization follows the system preference, including the early HTML initialization. The explicit theme control updates the root `data-theme` and browser theme-color metadata. Until a manual toggle, the mounted app follows system preference changes. A manual choice lasts for that mounted session; there is no local-storage persistence.

React Router retains lazy-loaded `/`, `/about`, `/resume`, `/apps`, `/apps/desktop-please`, and catch-all routes. The Desktop Please privacy document remains the static `/apps/desktop-please/privacy.html` path. Pathname changes reset scroll to the top, history scroll restoration is manual, and document titles follow route metadata. Existing GitHub Pages redirect/restore behavior and deployment configuration remain part of the application contract.

Visible focus uses a 2px theme-aware outline with 3px offset. Reduced-motion CSS disables transitions, animations, and smooth scrolling globally. CSS smooth scrolling and short hover transitions otherwise remain; no new animation runtime is required.

## Evidence and maintenance

This record is based on the current styles and components, not a new browser validation claim. Prior build, responsive, route, PDF, asset, and link checks are documented in `docs/portfolio-update.md`. Keep any future verification claims tied to their actual checks. Preserve verified public facts and source links when changing presentation, and update this scoped record if the implementation changes.
