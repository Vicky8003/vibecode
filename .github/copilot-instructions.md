# Copilot Instructions for weathertoday

## Project Overview
- This is a React app bootstrapped with Create React App (CRA).
- The goal is to build a weather information app. The current codebase is the CRA starter template.

## Architecture & Key Files
- Main entry: `src/index.js` renders the root `App` component.
- UI logic lives in `src/App.js` (currently a placeholder).
- Static assets and manifest: `public/` (e.g., `index.html`, `manifest.json`).
- Styling: `src/App.css`, `src/index.css`.
- Tests: `src/App.test.js` (uses React Testing Library and Jest).
- Performance reporting: `src/reportWebVitals.js` (optional, see comments in `index.js`).

## Developer Workflows
- **Start dev server:** `npm start` (hot reloads, runs on localhost:3000).
- **Run tests:** `npm test` (Jest in watch mode; see `src/setupTests.js` for custom matchers).
- **Build for production:** `npm run build` (outputs to `build/`).
- **Eject config:** `npm run eject` (irreversible; exposes underlying config).

## Patterns & Conventions
- Components are function-based and use JSX.
- CSS modules are not used; global styles in `.css` files.
- Testing uses React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`).
- No custom routing, state management, or API integration yet.
- All external dependencies are listed in `package.json`.
- No environment variables or custom build steps at present.

## Integration Points
- To fetch weather data, add API calls in `App.js` or new components.
- For new features, create components in `src/` and import into `App.js`.
- Add tests for new components in `src/` with `.test.js` suffix.

## Examples
- See `src/App.test.js` for a basic test pattern.
- See `src/App.js` for the main component structure.

## How to Extend
- Add weather API integration in `App.js`.
- Create new UI components in `src/`.
- Update `public/index.html` for meta tags or analytics.

---
If any conventions or workflows are unclear, please ask for clarification or provide feedback to improve these instructions.