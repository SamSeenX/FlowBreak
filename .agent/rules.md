# FlowBreak - Project Rules

## Architecture
- **No monolithic files.** CSS lives in `css/`, JS modules in `js/`, HTML is the slim shell in `index.html`.
- **ES Modules only.** All JS uses `import`/`export`. The entry point is `js/app.js` loaded with `type="module"`.
- **Centralized state.** All mutable state lives in `js/state.js`. No loose global variables.

## Styling
- **Use CSS custom properties** from `css/variables.css` for all colors, spacing, and design tokens.
- **No inline styles.** All styling goes in the appropriate CSS file by component type.
- **No CSS frameworks.** Vanilla CSS only unless the user explicitly requests otherwise.

## Code Quality
- **Null-safe DOM access.** Always use optional chaining (`?.`) or null checks when querying DOM elements.
- **No hardcoded values** in user-facing strings. Always reference settings (e.g., `state.settings.focusInterval` not `20`).
- **Clean imports.** Remove unused imports before committing.

## Accessibility
- All icon-only buttons must have `aria-label` attributes.
- Interactive SVG elements (progress bars) must have `role` and `aria-value*` attributes.
- Modals must support `Escape` to close.

## Development & Serving
- **Modular ES Modules** require a local web server to run due to CORS security policies on the `file://` protocol.
- Always use `npm start` (which runs `npx serve .`) to develop and test the application.

## File Naming
- CSS files: lowercase, named by component (`card.css`, `timer.css`, `modal.css`).
- JS files: lowercase, named by function (`timer.js`, `audio.js`, `storage.js`).
- Keep each file focused on a single responsibility.
