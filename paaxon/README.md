# PaaxonAI Technologies – Learning Platform

Learning platform for courses, internships, and AI upskilling. Built with React, Vite, TypeScript, and Tailwind.

---

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Environment

Copy env template and set values (never commit `.env`):

```bash
cp .env.example .env
```

- `VITE_WHATSAPP_NUMBER` – WhatsApp chat number (E.164, e.g. `919962264760`)
- `VITE_WEB3FORMS_ACCESS_KEY` – Web3Forms key for contact/course/internship forms

---

## Production build (local)

```bash
npm run build
npm run preview   # serve dist at http://localhost:4173
```

Static output is in `dist/`. Deploy `dist/` to any static host (Netlify, Vercel, S3, etc.) with SPA fallback to `index.html`.

---

## Production with Docker

Uses a multi-stage build: Node for build, Nginx for serving.

### Build and run

```bash
# Optional: set env for build-time Vite vars
cp .env.example .env
# Edit .env with VITE_WHATSAPP_NUMBER, VITE_WEB3FORMS_ACCESS_KEY

# Build and start (port 8080)
docker compose up -d --build
```

App: [http://localhost:8080](http://localhost:8080).

### Build args (when not using .env)

- `VITE_WHATSAPP_NUMBER` – default `919962264760`
- `VITE_WEB3FORMS_ACCESS_KEY` – from env or build arg
- `VITE_BASE_URL` – base path if app is not at `/` (e.g. `/app/`)

Example with build args:

```bash
docker build \
  --build-arg VITE_WHATSAPP_NUMBER=919962264760 \
  --build-arg VITE_WEB3FORMS_ACCESS_KEY=your_key \
  -t paaxonai .
docker run -p 8080:80 paaxonai
```

---

## Project structure

```
unilearnersnew/
├── public/           # Static assets (favicon, images)
├── src/
│   ├── components/   # UI components, layout, sections
│   ├── config/       # Env and app config
│   ├── contexts/     # React contexts
│   ├── data/         # Static data (courses, testimonials)
│   ├── pages/        # Route pages
│   └── ...
├── .env.example      # Env template
├── Dockerfile       # Production image (build + nginx)
├── docker-compose.yml
├── nginx.conf        # Nginx config for SPA
└── vite.config.ts
```

---

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start dev server         |
| `npm run build`| Production build → dist/ |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint               |
