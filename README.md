# Muhammad Zaeem Khaliq — Portfolio

Personal portfolio site built with **React 19 + TypeScript + Vite**.

## Scripts

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Start the dev server                             |
| `npm run build`     | Typecheck and build to `build/`                  |
| `npm run preview`   | Serve the production build locally               |
| `npm run lint`      | ESLint (incl. `jsx-a11y` accessibility rules)    |
| `npm run typecheck` | TypeScript only                                  |

## Editing content

All content lives in [`src/data/profile.ts`](src/data/profile.ts): profile, experience, skills,
education and links. Components only render it.

- **Profile photo:** add an image to `public/` (e.g. `public/profile.jpg`) and set `photo: '/profile.jpg'`.
- **Résumé:** replace `public/resume.pdf` (used by the "Download résumé" button).

## Structure

```
src/
  components/   Section components (Header, Hero, About, Experience, Skills, Education, Contact, Footer)
  hooks/        useTheme, useActiveSection, useReveal
  data/         profile.ts — site content
  styles/       global.css — design tokens (dark/light green theme) and layout
```

## Accessibility

Skip link, semantic landmarks and headings, keyboard-operable mobile menu (Escape to close),
visible focus rings, AA colour contrast in both themes, `prefers-reduced-motion` and
`forced-colors` support, and a theme toggle that respects the system preference.

## Deployment

The build outputs to `build/`, which both hosting setups deploy from:

- **Firebase Hosting** — `firebase.json`, `.firebaserc`, `.github/workflows/firebase-hosting-*.yml`
- **Azure Static Web Apps** — `.github/workflows/azure-static-web-apps-*.yml`
