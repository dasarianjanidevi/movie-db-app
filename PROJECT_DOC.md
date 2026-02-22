# Movie / TV Show Database Application

## Project Description

A Movie/TV Show Database App built with React that fetches and displays movie and TV show information using public APIs. Users can browse trending content, search for movies or shows, and view detailed information such as ratings, overview, cast, and release date.

## Features Implemented

### Authentication (Login & Logout)
- **Login** using CCBP JWT API: `https://apis.ccbp.in/login`
- On successful login: JWT token is stored in `localStorage` and user is redirected to Dashboard
- **Demo Login** option for users without CCBP credentials
- Only authenticated users can browse movies/TV shows, search, and view details
- Unauthenticated users are redirected to the Login page
- **Logout** clears JWT token and restricts access to protected pages

### Core User Features
- Browse **trending movies** and **trending TV shows** (TMDB API)
- **Search** movies or TV shows by name
- View **detailed** movie/show information
- View **ratings** and **release dates**
- View **posters** and thumbnails

### Movie / TV Show Details Page
Each movie or TV show displays:
- Title
- Poster image
- Overview / description
- Rating
- Release date / First air date
- Genre

### Edge Cases Handled
- No search results → user-friendly message
- API rate limits → error message shown
- Network errors → error message shown
- Missing poster images → placeholder image
- Unauthorized access → redirect to Login

## Tech Stack

- **React.js** with TypeScript
- **React Router** for routing
- **JWT Authentication** (CCBP Login API)
- **TMDB API** (The Movie Database) for movies and TV data
- **Vite** for build tooling
- **Tailwind CSS** for styling

## Application Flow

1. User opens the app → if not logged in, redirected to Login page
2. User signs in (CCBP credentials or Demo Login) → JWT stored
3. Trending movies/TV shows are loaded on the Dashboard
4. User can search or click a card to open the detail page
5. Detail page shows full information (poster, overview, rating, genre, date)
6. Logout clears session and redirects to Login

## Resume-Ready Description

Built a Movie/TV Show Database application using React with JWT-based authentication and the TMDB public API to display trending content, enable search, and show detailed movie and TV show information with a responsive UI.
