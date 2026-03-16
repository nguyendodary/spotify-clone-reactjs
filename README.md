# Spotify Clone

A Spotify-inspired music streaming web app built with React 19, Vite 8, Tailwind CSS 4, and Lucide React.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)

---

## Features

- Play / pause / skip tracks with a global audio player
- Seekbar with click-to-seek and real-time progress
- Volume control with mute toggle
- Album pages with dynamic gradient backgrounds
- Responsive dark UI (Spotify-style)

---

## Project Structure

```
spotify-clone/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Mock data & SVG album art
│   ├── components/          # React components
│   │   ├── AlbumItem.jsx
│   │   ├── Display.jsx
│   │   ├── DisplayAlbum.jsx
│   │   ├── DisplayHome.jsx
│   │   ├── Navbar.jsx
│   │   ├── Player.jsx
│   │   ├── Sidebar.jsx
│   │   └── SongItem.jsx
│   ├── context/
│   │   └── PlayerContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
└── vite.config.js
```

---

## Running Locally

**Requirements:** Node.js >= 18, npm >= 9

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Other commands

```bash
npm run build      # Production build → dist/
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
```

---

## Running with Docker

**Requirements:** Docker & Docker Compose

### Using Docker Compose (recommended)

```bash
# Build and start
docker compose up --build -d

# Stop
docker compose down
```

Open [http://localhost:3000](http://localhost:3000)

### Using Docker directly

```bash
# Build image
docker build -t spotify-clone .

# Run container
docker run -d -p 3000:80 --name spotify-clone spotify-clone

# Stop and remove
docker stop spotify-clone && docker rm spotify-clone
```

---

## Tech Stack

| | |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool |
| Tailwind CSS 4 | Styling |
| React Router DOM 7 | Client-side routing |
| Lucide React | Icons |
| Nginx | Production server (Docker) |

---

## License

For educational purposes only. Spotify® is a registered trademark of Spotify AB.
