# Movie / TV Show Database App

A React app with JWT authentication (CCBP) and **The Movie Database (TMDB)** for browsing trending movies/TV shows, search, and detail pages.

## Features

- **Login / Logout** – JWT via [CCBP Login API](https://apis.ccbp.in/login)
- **Trending** – Movies and TV shows (TMDB)
- **Search** – By name for movies and TV shows
- **Details** – Title, poster, overview, rating, release date, genre
- **Protected routes** – Unauthenticated users are redirected to Login

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **TMDB API key**

   - Sign up at [themoviedb.org](https://www.themoviedb.org/signup) and create an API key under [API Settings](https://www.themoviedb.org/settings/api).
   - Copy `.env.example` to `.env` and set your key:

   ```bash
   cp .env.example .env
   # Edit .env and set VITE_TMDB_API_KEY=your_key
   ```

3. **Login**

   Use your **CCBP Learning Portal** username and password to sign in.

4. **Run**

   ```bash
   npm run dev
   ```

   Open the URL shown (e.g. `http://localhost:5173`).

## Tech Stack

- React 18, Vite, TypeScript
- React Router
- JWT (localStorage)
- TMDB API
- Tailwind CSS

## Edge cases

- No search results → message shown
- API errors / rate limits → error message
- Missing poster → placeholder image
- Unauthorized → redirect to Login

## Build

```bash
npm run build
npm run preview
```
