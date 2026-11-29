# Kola Gokul Maruthi — Creative Portfolio & Studio

A static, zero-backend editorial portfolio with a 3-practice Gate & live hover color morphing (**Motion Graphics**, **AI Video**, **Video Editor**), SVG film grain overlay, kinetic typography, and a hidden standalone Admin Panel (`/admin`).

## Static Deployment on GitHub Pages (No Node.js Server Required)

The production site exports to a pure static HTML/CSS/JS bundle (`out/`) via `next build` (`output: "export"`).

1. **Enable GitHub Pages**: Go to your repository **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Every push to `main` automatically runs [deploy.yml](.github/workflows/deploy.yml) and publishes to:
   - Portfolio: `https://lingamalluritesh.github.io/KOLA-GOKUL-MARUTHI/`
   - Hidden Admin Panel: `https://lingamalluritesh.github.io/KOLA-GOKUL-MARUTHI/admin/`

## Hidden Admin Panel (`/admin`)
- Completely decoupled from the public UI (zero links in the portfolio).
- Default PIN: `maruthi2026`.
- **Save Preview**: Saves drafts in your browser (`localStorage`) for instant preview (`/?preview=1`).
- **Publish to GitHub**: Commits edits to `src/data/portfolio-content.json` directly via the GitHub Contents API (using a Personal Access Token stored privately in your browser), triggering an automatic GitHub Pages rebuild.
- **Download JSON**: Export `portfolio-content.json` anytime.
