# Saranya M. — Developer Portfolio

React + Vite portfolio with Framer Motion and Lucide icons, deployed to GitHub Pages with GitHub Actions.

Live URL: https://SaranyaM10.github.io/saranya-portfolio/

## Run locally (VS Code)

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173/saranya-portfolio/
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

### Windows PowerShell
If PowerShell blocks `npm` with an execution-policy error, use the `.cmd` versions:

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
npm.cmd run preview
```

## Editing content
All text, links and project data are in `src/data/content.js`. Nothing is invented: unknown values are `null`.

Things you should fill in yourself:
1. **Internship designation** — `experience.role` is set to a generic "Intern". Replace it with the exact title on your internship certificate, and add `dates` only if the certificate states them.
2. **Repository links** — set `repo: 'https://github.com/SaranyaM10/<repo-name>'` per project. Until then, cards link to your GitHub profile.
3. **Live demos** — set `demo: 'https://...'` only for projects that are really deployed. The button appears automatically.
4. **Certificate previews** — put the PDF/image in `public/certificates/` and set `file: 'certificates/<name>.pdf'`.
5. **Contact form** — deliberately not included. Add one only after configuring a real service (for example Formspree).

Replace `public/profile.webp` or `public/Saranya-M-Resume.pdf` to update the photo or resume.

## Deploy to GitHub Pages
1. Create a GitHub repository named **saranya-portfolio** (the `base` in `vite.config.js` is `/saranya-portfolio/`; change both if you rename it).
2. Push the project:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/SaranyaM10/saranya-portfolio.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` checks out the code, sets up Node, runs `npm ci` and `npm run build`, uploads `dist/` and deploys it on every push to `main`.

> `npm ci` needs `package-lock.json`, which is included. If you change dependencies, run `npm install` and commit the updated lock file.

## Structure
```
public/            profile.webp, resume PDF, certificates/, favicon
src/components/    Navbar, ProjectCard, Reveal, BackToTop, ...
src/sections/      Hero, About, Skills, Experience, Projects, Education, Certifications, Contact
src/data/          content.js (all content)
src/index.css      global styles and theme tokens
.github/workflows/ deploy.yml
```
