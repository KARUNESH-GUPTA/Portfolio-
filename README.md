# Portfolio Frontend

This directory contains the static assets for the portfolio website.

## 📂 Structure

-   **`index.html`**: The main entry point of the application. It contains the semantic HTML structure.
-   **`assets/css/style.css`**: The main stylesheet. It uses CSS Custom Properties (variables) for theming and includes the "Cyberpunk" design system.
-   **`assets/js/app.js`**: The main JavaScript file. It handles:
    -   Portfolio data (JSON object).
    -   DOM manipulation and event listeners.
    -   Modal logic.
    -   Contact form submission (AJAX).
    -   Parallax and scroll animations.

## 🎨 Design System

The design follows the specifications in `../portfolio-design-spec.md`.

-   **Colors:** Defined in `:root` in `style.css`.
-   **Typography:** Uses 'Orbitron', 'Rajdhani', and 'Inter' fonts via Google Fonts.
-   **Animations:** CSS transitions and keyframes are used for hover effects and modal animations.

## 🛠️ Development

To make changes:
1.  Edit `index.html` for content structure.
2.  Edit `assets/css/style.css` for styling.
3.  Edit `assets/js/app.js` for logic and data updates.

The backend serves these files statically. Refresh the browser to see changes (ensure cache is disabled or hard refresh).
