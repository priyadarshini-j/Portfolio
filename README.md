# Priyadharshini J – React Portfolio

React + Vite portfolio in a dark glass style. Your original About and Contact sections are kept.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Where things are
- `src/data.js` – all your text (skills, projects, internships, education, certifications, links). Edit here first.
- `src/components/` – one JSX + CSS file per section (Navbar, Hero, About, Skills, Projects, Experience, Education, Contact).
- `public/profile.jpg` – profile photo (enhanced). Replace it to change the photo.
- `public/Priyadharshini_J_Resume.pdf` – file behind every Download Resume button.
- `src/index.css` – colours (CSS variables) and the shared heading and scroll-reveal styles.

## To do
- Replace the project `repo` links in `src/data.js` with each project's own GitHub URL.

## Deploy free
Push to GitHub, then import the repo on Vercel or Netlify (build command `npm run build`, output `dist`).
