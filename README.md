# Web D. Loper

React + Vite + Tailwind CSS. Single-page portfolio with all content in
`src/data.jsx`, so projects and skills can be updated without touching
component code. `npm run build` also pre-renders the page to static HTML.


https://web-d-loper.vercel.app/

## Project structure

```
portfolio-project/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── favicon.svg       browser tab icon
│   ├── favicon.ico       same icon for browsers without SVG support
│   ├── apple-touch-icon.png
│   ├── og.png            image shown when the link is shared
│   └── music.mp3         "Ethnic Tribal Jungle Music" by FreeMusicForVideo (Pixabay Content License)
├── scripts/
│   └── prerender.mjs     writes the rendered page into dist/index.html
└── src/
    ├── main.jsx          browser entry point
    ├── entry-server.jsx  build-time rendering entry point
    ├── App.jsx           page layout, assembles all sections
    ├── data.jsx           ← EDIT THIS to update your content
    ├── index.css         colors (light and dark) and shared styles
    └── components/
        ├── Nav.jsx
        ├── Hero.jsx
        ├── CodeRain.jsx  falling characters, continuous across all sections
        ├── RainToggle.jsx  button that stops the animation, with a glitch effect
        ├── MusicToggle.jsx button that plays public/music.mp3 and jumps on its drum hits
        ├── Work.jsx
        ├── Skills.jsx    skills and certification path
        └── Contact.jsx
```

## 1. Run it locally

You need Node.js installed (18+). Check with:

```bash
node -v
```

If you don't have it, install from nodejs.org, or use nvm.

Then, inside the project folder:

```bash
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`). Edits to any file
hot-reload instantly.

## 2. Edit your content

Open `src/data.jsx`. Everything on the page — your bio, project list, skills,
cert track, contact links — lives in that one file. You will not need to
touch any component file unless you want to change layout or add a new
section.

To change colors, edit `tailwind.config.js` under `theme.extend.colors`.

## 3. Put it on GitHub

```bash
cd portfolio-project
git init
git add .
git commit -m "Initial portfolio"
```

Create a new empty repo on github.com (no README/gitignore — you already
have files), then:

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

## 4. Deploy on Vercel

1. Go to vercel.com and sign in with GitHub.
2. Click "Add New" → "Project".
3. Import the repo you just pushed.
4. Vercel auto-detects Vite — leave the build settings as-is
   (Build Command: `npm run build`, Output Directory: `dist`).
5. Click Deploy.

You'll get a live URL like `your-repo-name.vercel.app` in about a minute.
Every future `git push` to `main` auto-redeploys.

## 5. Custom domain (optional)

In the Vercel project → Settings → Domains, add your domain and follow the
DNS instructions it gives you (usually one CNAME or A record at your
registrar). If you don't have a domain yet, the free `.vercel.app` one works
fine to share right away.

## Notes

- Project statuses (`live` / `dev`) and links are all in the `projects` array
  in `data.jsx`.
