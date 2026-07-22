# CineStream

A modern, responsive Netflix-style movie discovery app powered by the TMDB API.  
Dark theme • Smooth animations • Horizontal scrolling rows • Live search • Trailers

---

## Features

- **Netflix-inspired dark UI** with smooth animations and hover effects
- **Responsive design** that works on desktop, tablet, and mobile
- **Featured banner** showing a trending movie at the top
- **Multiple movie rows**:
  - Trending
  - Popular
  - Top Rated
  - Now Playing
  - Upcoming
- **Movie cards** with poster, title, rating, and hover details
- **Movie Details page** with backdrop, overview, genres, cast, and trailer
- **Live search** that updates as you type
- Lazy-loaded images and optimized performance

---

## Tech Stack

- **React** (Vite)
- **TMDB API**
- CSS / Tailwind (or your preferred styling)

---

## Getting Started

### Prerequisites

- Node.js 18 or higher
- A free TMDB API key ([get one here](https://www.themoviedb.org/settings/api))

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/cinestream.git
   cd cinestream
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create your environment file
   ```bash
   cp .env.example .env
   ```

4. Add your TMDB API key to `.env`
   ```env
   VITE_TMDB_API_KEY=your_api_key_here
   ```

5. Start the development server
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:5173`

---

## Environment Variables

| Variable              | Description                  |
|-----------------------|------------------------------|
| `VITE_TMDB_API_KEY`   | Your TMDB v3 API key         |

> **Important:** Never commit your real `.env` file. Only `.env.example` should be in the repository.

---

## Project Structure

```
src/
├── components/     # Reusable UI components (MovieCard, Navbar, Row, etc.)
├── pages/          # Home and Movie Details pages
├── services/       # TMDB API calls
├── hooks/          # Custom hooks (useFetch, useDebounce, etc.)
└── styles/         # Global styles
```

---

## TMDB Endpoints Used

| Endpoint              | Purpose                     |
|-----------------------|-----------------------------|
| `/trending/movie/week`| Trending movies             |
| `/movie/popular`      | Popular movies              |
| `/movie/top_rated`    | Top rated movies            |
| `/movie/now_playing`  | Currently in theaters       |
| `/movie/upcoming`     | Upcoming releases           |
| `/search/movie`       | Search by title             |
| `/movie/{id}`         | Movie details               |
| `/movie/{id}/videos`  | Trailers                    |

---

## License

MIT
