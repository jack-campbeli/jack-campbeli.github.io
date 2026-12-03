# Career portfolio redesign

This document records the implemented career portfolio redesign described in `PRODUCT.md` and `docs/portfolio-update.md`. Its scope is this redesign and the current React/CSS source. It is not a silent replacement of the incumbent root `design.md`, which remains untouched. That legacy document includes outdated light-only guidance and old homepage metadata, principles-card, and navigation-card patterns. The architecture summary in `AGENTS.md` also retains some older homepage wording.

## Purpose and content

The site introduces Jack through his progression from municipal engineering automation to healthcare data engineering. It serves hiring managers, collaborators, and people exploring his work, with direct paths to his resume and contact links. First-person writing, a real portrait, substantive selected work, and a compact career chronology carry the page. Describe only approved public work; do not introduce customer identities, deal values, internal repository names, algorithms, schemas, implementation details, or invented interests.

## Typography, color, and dimensions

The font stack is `'Manrope', 'Avenir Next', 'Segoe UI', sans-serif`. Body text is 16px with 1.58 line height. Page titles share a fluid 34–56px scale, section titles range from 24–34px, and project headings range from 18–24px. The homepage headline uses 1.08 line height and a 21ch maximum width. Case-study paragraphs have a 68ch maximum width. Inline links in main paragraphs and lists are underlined, with a 0.2em underline offset.

The light theme uses warm paper: background `#fbf7f2`, surface `#fffdf9`, soft surface `#f5ede2`, text `#233136`, muted text `#5f6d71`, terracotta accent `#c75d35` and stronger accent `#9d4324`, and link blue `#2b6f8b`. The dark theme uses ink: background `#12181b`, surface `#182126`, soft surface `#223038`, text `#edf1ee`, muted text `#a8b6b8`, accent `#de845f` and stronger accent `#f0b090`, and links `#88bfd6`.

Primary actions use paired foreground/background tokens in both themes. Light: `--color-cta-bg: #233136`, `--color-cta-text: #fffdf9`, hover background `#182124`. Dark: background `#edf1ee`, text `#12181b`, hover background `#ffffff`. The header monogram uses the original warm gradient, with dark lettering in dark mode for contrast.

The shared wrapper is 1120px maximum, including its padding under global border-box sizing. Horizontal padding is `clamp(18px, 4vw, 32px)`. Narrow content is 760px maximum. Major sections are separated by 28–44px. Rounded outer panels use 18–28px of padding and a 20–28px radius. Titles, paragraphs, and captions sit closer together. Related work and resume entries share their section’s outer padding and use thin horizontal dividers. Portrait corners use the 16px small radius.

The complete CSS custom-property values, including dark overrides, are recorded directly from `src/styles/variables.css` in `.impeccable/design.json`.

## Page composition

Home opens with a two-column introduction and a 180–264px portrait column. The photo is cropped to 4:5 on larger screens. Its caption gives Jack’s name, role, and location. The two pill actions have a 44px minimum height.

The heading and introduction for selected work sit together above one rounded panel. Inside it, each project pairs a title column with a wider description column. The chronology uses this same column alignment. Three smaller projects follow in a three-column grid, then a contact invitation.

About pairs a portrait with a biography and uses two equally wide columns for the creative and teaching sections. The resume groups experience, education, skills, and projects by section. Location and date sit beside each role, and the PDF download is the primary action. Apps and Desktop Please retain their setup, support, and privacy paths.

## Responsive layout and interaction

At 720px and below, Home stacks project titles above descriptions, the portrait and caption share one compact row, and the smaller projects stack. About puts the portrait beside the greeting with the biography below. Resume places location and date above each role and stacks the header actions at 760px. The minimum supported width is 320px.

The pill-shaped header holds route links, a theme control, and the desktop contact action. Navigation collapses at 780px, and the compact header hides the contact action at 640px. The mobile menu exposes its expanded state and closes on navigation. The sticky header is constrained by the header rail. Footer contact and profile links remain available.

Theme initialization follows the system preference, including the early HTML initialization. The explicit theme control updates the root `data-theme` and browser theme-color metadata. Until a manual toggle, the mounted app follows system preference changes. A manual choice lasts for that mounted session; there is no local-storage persistence.

React Router retains lazy-loaded `/`, `/about`, `/resume`, `/apps`, `/apps/desktop-please`, and catch-all routes. The Desktop Please privacy document remains the static `/apps/desktop-please/privacy.html` path. Pathname changes reset scroll to the top, history scroll restoration is manual, and document titles follow route metadata. Existing GitHub Pages redirect/restore behavior and deployment configuration remain part of the application contract.

Visible focus uses a 2px theme-aware outline with 3px offset. Reduced-motion CSS disables transitions, animations, and smooth scrolling globally. CSS smooth scrolling and short hover transitions otherwise remain; no new animation runtime is required.

## Evidence and maintenance

This record is based on the current styles and components, not a new browser validation claim. Prior build, responsive, route, PDF, asset, and link checks are documented in `docs/portfolio-update.md`. Keep any future verification claims tied to their actual checks. Preserve verified public facts and source links when changing presentation, and update this scoped record if the implementation changes.
