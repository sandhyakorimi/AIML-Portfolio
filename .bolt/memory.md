# Project memory

## Product intent & audience

- Single-page, frontend-only portfolio for Venkata Prasad Pandilla, an AI/ML Engineer (a real person — never describe the site owner as a "model"); audience is recruiters, hiring managers, and peers.
- Stack: Vite + React, JavaScript only (.jsx/.js, no TypeScript artifacts), Tailwind CSS, Framer Motion, HTML canvas; no backend, database, auth, external APIs, or API keys.
- All content lives in `src/data/portfolio.js`; only user-supplied facts — no invented skills, metrics, employers, or testimonials; buttons without links are hidden.
- Contact: email (pandillavenkataprasad@gmail.com), LinkedIn, GitHub, resume at `/resume.pdf`; hero uses `/profile.png` (transparent background; face pixels never redrawn or altered).

## Brand personality & voice

- First-person personal wording throughout (e.g., "Hi, I'm Venkata Prasad", "About me", "My skills", "My projects", "My journey", "I'm looking for an AI/ML Engineer role. Let's talk.").
- Futuristic AI framing is thematic only; avoid model/ML jargon applied to the person.
- Professional, honest labeling for demos ("browser demo with sample data, not the original model", "scripted demo").

## Visual design & UX direction

- Cinematic futuristic AI: deep navy-to-black, glowing cyan/electric blue, warm orange-red data accents, bokeh particles, glass HUD panels with circuit lines; text stays on calm dark areas.
- Hero photo: `/profile.png` in a perfect circular frame (~420px desktop), `object-fit: cover` + `object-position: top` (no stretching), centered dark navy→cyan radial gradient fill (never white), soft fade blending shoulders into background, subtle cyan rim glow. Sphere and orbit rings centered exactly on the circle, rendered behind the photo so no lines cross the face. Three floating glass tags around the circle without covering the face: "Python", "Machine Learning", "RAG (building)". Photo vertically centered with the left text column; mobile: photo above name at ~260px.
- No decorative text overlays in the hero: large "AI" text, "CORE / 001 ONLINE" / "ONGOLE / AP MCA / 2026" telemetry labels, and the repeated "AI/ML ENGINEER · 2026" line above the name are all removed. Hand artwork also removed.
- Sticky top nav with the owner's name and section links; skippable <2s loader.
- Skills: node graph with visible category-to-skill connection lines, evenly spread nodes, no overlapping labels, no percentage bars.
- Journey timeline: vertical line aligned to dots, clear of dates, spaced cards, order MCA → internship → B.Com, no "Epoch" labels.
- Robot panel shows only real skills/projects; no fabricated values.
- Responsive: reduce particles, disable parallax on mobile; keyboard accessible, strong contrast, `prefers-reduced-motion` respected, canvas pauses off screen; heavy components lazy-loaded.

## Decisions, constraints & rationale

- Stay within template packages plus Framer Motion; icons via lucide-react; `@/` path alias for imports.
- AI Lab demos are pure client-side JS: Naive Bayes spam detector (sample data; accuracy figure excluded there) and keyword-matching "Ask my portfolio" terminal.
- Verification catches syntax errors in `portfolio.js` after edits (comma omissions occurred twice) — run checks after data edits.
- Incremental work only; keep existing visuals, colors, and demos when applying changes; hero edits were scoped strictly to the photo area.

## Open questions & assumptions

- Confirm `/resume.pdf` and `/profile.png` exist and are correct at deploy time.
- Deployment target not yet specified (static hosting assumed).
- Global authoring rules exist in `.bolt/prompt` and are not duplicated here.