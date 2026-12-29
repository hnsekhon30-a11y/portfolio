# Noor's Digital World

A character-led personal portfolio for Noor, focused on AI, data analytics, business intelligence and creative technology.

Built with React, Vite, Tailwind CSS, Framer Motion and React Three Fiber.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## The 3D character

The portfolio uses the Meshy GLB character at `public/gil.glb`. The file in this repository has been byte-for-byte verified against the GLB uploaded for this portfolio.

The character is a static mesh (no skeletal rig or animation clips). The persistent Three.js scene therefore animates the camera and character group subtly without attempting unsupported facial or limb animation.

The character is loaded once in `src/scene/SceneExperience.jsx`. Scroll progress moves the camera through a sequence of cinematic viewpoints. The model is normalized to a consistent height at runtime.

## Content editing

All portfolio content is data-driven:

- `src/data/content.js` — profile, About copy, education, certifications and social links.
- `src/data/skills.js` — skill categories and descriptions.
- `src/data/experience.js` — work timeline.
- `src/data/projects.js` — project cards and case-study content.

Replace `public/resume.pdf` with the latest resume before publishing.

## Deployment

Import this repository into Vercel and select Vite. The project does not require environment variables for the current frontend-only experience.

## Notes

- The 3D character is rendered in a persistent fixed Canvas.
- The camera responds to overall page scroll progress.
- The character GLB is approximately 26 MB; optimize/compress it before production if load performance needs improvement.
- The model has no rig or animation clips; eye tracking and independent gestures require a separately rigged asset.
- Reduced-motion preferences are respected in CSS. Consider lowering the 3D scene quality further for low-end mobile devices.
