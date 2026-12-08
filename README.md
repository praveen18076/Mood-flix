# MoodFlix — Your Mood, Your Movie

A cinematic, mood-driven movie discovery platform built with **React, Vite, Tailwind CSS, Framer Motion, Lucide React, Node.js, Express, MongoDB, JWT Authentication, and the TMDB API**.

## Features
- **Dynamic Cinematic Hero Background**: Dual-layer crossfade backdrop (`https://image.tmdb.org/t/p/original/{backdrop_path}`) that transitions smoothly whenever you select a movie card, switch moods, or pick a Weekend Special category.
- **Mood-Based Recommendation Engine**: Combine multiple moods (`Happy`, `Sad`, `Romantic`, `Thriller`, `Mind-Bending`, `Adventure`, `Motivational`, `Nostalgic`, `Horror`, `Relaxed`) with Language, Genre, Runtime, Release Period, and Viewing Preference filters.
- **Weekend Special**: 7 curated TMDB-powered categories (*Friday Night Thrillers*, *Saturday Movie Marathon*, *Sunday Comfort Movies*, *Date Night Specials*, *Family Movie Night*, *Mind-Blowing Weekend*, *Underrated Masterpieces*).
- **Movie Details Modal**: Backdrop, tagline, overview, TMDB rating, runtime, release date, genres, cast & crew, YouTube trailer player, and similar movies.
- **Discovery & Personalization**: Instant TMDB search, Watchlist (`My List`), Recently Viewed history, Surprise Me, Movie Roulette wheel, and a Friday/Saturday/Sunday Weekend Movie Planner.

## Setup

### 1. Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env
# Fill in TMDB_ACCESS_TOKEN (v4 read token) or TMDB_API_KEY (v3 key),
# plus MONGODB_URI and JWT_SECRET in .env
npm run dev
```

### 2. Frontend (`client/`)
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
