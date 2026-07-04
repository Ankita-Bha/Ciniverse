<div align="center">

# 🎬 Ciniverse

**A full-stack MERN movie & TV discovery platform powered by the TMDB API — browse, search, review, and favorite titles.**

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![MUI](https://img.shields.io/badge/MUI-007FFF?style=flat-square&logo=mui&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=flat-square&logo=redux&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)

</div>

---

## 📖 Overview

Ciniverse is a cinematic universe explorer built on the MERN stack. The Express backend proxies The Movie Database (TMDB) API for movie, TV, and person data while persisting users, reviews, and favorites in MongoDB; the React client delivers a polished streaming-style UI with hero sliders, cast carousels, and dark/light themes. Registered users can favorite titles, write reviews, and manage their account, with everything protected by JWT authentication.

## ✨ Features

- **Movie & TV browsing** — popular and top-rated lists with pagination, powered by live TMDB data
- **Rich detail pages** — backdrops, posters, circular rating indicators, cast slides, trailers/videos, and recommendations
- **Full-text search** — search across movies, TV shows, and people from a single search page
- **Person pages** — actor/crew biographies with a grid of their credited media
- **User accounts** — signup/signin via a modal, JWT-secured sessions, and password update (PBKDF2-hashed passwords with per-user salt)
- **Favorites** — add/remove favorites synced to MongoDB, with a personal favorites page
- **Reviews** — write and delete your own reviews on any title and manage them from a reviews page
- **Theming & UX polish** — MUI dark/light mode toggle, global loading overlay, toast notifications, and Swiper-driven carousels

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React 18 (Create React App), React Router 6 |
| UI | Material UI 5 (@mui/material, @mui/icons-material, @mui/lab), Emotion |
| State | Redux Toolkit + React Redux |
| Forms & Validation | Formik + Yup |
| Backend | Node.js, Express 4 |
| Database | MongoDB with Mongoose 6 |
| Auth | JSON Web Tokens (jsonwebtoken), PBKDF2 password hashing (Node crypto) |
| External API | TMDB (The Movie Database) via Axios |
| Deployment | Vercel config for the server (`server/vercel.json`) |

## 📂 Project Structure

```text
Ciniverse/
├── client/
│   └── src/
│       ├── api/
│       │   ├── client/            # public/private Axios clients (JWT header injection)
│       │   └── modules/           # media, person, genre, review, favorite, user APIs
│       ├── components/
│       │   ├── common/            # HeroSlide, MediaGrid, CastSlide, AuthModal,
│       │   │                      #   CircularRate, Topbar, Sidebar, UserMenu, ...
│       │   └── layout/MainLayout.jsx
│       ├── pages/                 # HomePage, MediaList, MediaDetail, MediaSearch,
│       │                          #   PersonDetail, FavoriteList, ReviewList, PasswordUpdate
│       ├── redux/                 # store + slices (user, theme mode, auth modal, loading)
│       ├── configs/               # theme, menu, and UI configs
│       └── routes/routes.jsx      # route table with protected pages
└── server/
    ├── index.js                   # Express app entry, MongoDB connection
    └── src/
        ├── routes/                # /api/v1 user, person, review, :mediaType routes
        ├── controllers/           # user, media, person, review, favorite controllers
        ├── models/                # user, review, favorite Mongoose models
        ├── middlewares/token.middleware.js   # JWT bearer auth
        ├── handlers/              # request validation + response helpers
        └── tmdb/                  # TMDB config, endpoints, API wrapper
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm (or yarn)
- A MongoDB instance (local or MongoDB Atlas)
- A TMDB API key ([themoviedb.org](https://www.themoviedb.org/settings/api))

### Installation

```bash
git clone https://github.com/Ankita-Bha/Ciniverse.git
cd Ciniverse

# Server
cd server
npm install

# Client
cd ../client
npm install
```

### Usage

1. Create `server/.env` with the variables listed below.
2. Start the backend (nodemon, defaults to port 5000):

```bash
cd server
npm start        # API served at http://localhost:5000/api/v1
```

3. Start the client in a second terminal:

```bash
cd client
npm start        # CRA dev server at http://localhost:3000
```

Sign up through the auth modal, then browse, search, favorite, and review titles.

## 🔐 Environment Variables

```bash
# server/.env
MONGODB_URL=      # MongoDB connection string
PORT=             # Optional, defaults to 5000
TOKEN_SECRET=     # Secret for signing JWTs
TMDB_BASE_URL=    # https://api.themoviedb.org/3/
TMDB_KEY=         # Your TMDB API key
```

## 🔮 Future Improvements

- Migrate the client from Create React App to Vite for faster builds
- Add watchlists and user profile pages alongside favorites
- Server-side caching of TMDB responses to cut latency and rate-limit usage
- Refresh-token flow instead of a single long-lived JWT
- Unit/integration tests for controllers and API modules

## 👤 Author

**Ankita Bhamidimarri** — [@Ankita-Bha](https://github.com/Ankita-Bha)

---

<div align="center">
<sub>⭐ If you found this project useful, consider giving it a star!</sub>
</div>
