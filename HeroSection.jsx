import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Info, Star, Bookmark, Check } from 'lucide-react';
import { TMDB_IMG_ORIGINAL, formatRuntime, getReleaseYear } from '../utils/moodConfig';
import { useAuth } from '../context/AuthContext';

export default function HeroSection({ movie, activeMood, onMoreInfo }) {
  const { watchlist, toggleWatchlist } = useAuth();
  const [layer, setLayer] = useState({ active: 'a', a: movie?.backdrop_path || '', b: '' });

  useEffect(() => {
    if (!movie?.backdrop_path) return;
    setLayer((prev) => {
      if (prev.active === 'a') {
        if (prev.a === movie.backdrop_path) return prev;
        return { active: 'b', a: prev.a, b: movie.backdrop_path };
      } else {
        if (prev.b === movie.backdrop_path) return prev;
        return { active: 'a', a: movie.backdrop_path, b: prev.b };
      }
    });
  }, [movie?.backdrop_path]);

  const inWatchlist = movie && watchlist.some((m) => (m.movieId || m.id) === (movie.movieId || movie.id));

  const bgUrl = (path) =>
    path ? `url('${path.startsWith('http') ? path : `${TMDB_IMG_ORIGINAL}${path}`}')` : 'none';

  return (
    <section
      id="hero-section"
      className="relative w-full min-h-[82vh] -mt-16 flex items-end overflow-hidden bg-surface-container-lowest"
    >
      {/* Dual Backdrop Layers for Smooth Crossfade */}
      <div
        id="hero-backdrop-a"
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out ${
          layer.active === 'a' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ backgroundImage: bgUrl(layer.a) }}
      />
      <div
        id="hero-backdrop-b"
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out ${
          layer.active === 'b' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ backgroundImage: bgUrl(layer.b) }}
      />

      {/* Multi-layered Dark Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/55 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/75 to-transparent pointer-events-none" />

      {/* Featured Movie Info */}
      <div className="relative z-10 w-full px-space-lg lg:px-space-xl pt-32 pb-space-xl max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={movie?.id || 'empty'}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            <div className="inline-flex items-center gap-space-sm px-space-md py-space-xs rounded-full bg-surface-container-high/80 backdrop-blur-md text-on-surface font-label-md text-label-md mb-space-md shadow-md">
              <span className="w-2 h-2 rounded-full bg-primary-container" />
              <span>Featured • {movie?.genres?.[0] || activeMood}</span>
            </div>

            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface tracking-tight mb-space-sm">
              {movie?.title || 'Loading Cinema...'}
            </h1>

            {movie?.tagline && (
              <p className="font-body-lg text-body-lg italic text-on-surface-variant mb-space-md">
                “{movie.tagline}”
              </p>
            )}

            <div className="flex flex-wrap items-center gap-space-md mb-space-md font-label-lg text-label-lg text-on-surface">
              <div className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container/80 backdrop-blur-md">
                <Star className="w-4 h-4 text-secondary fill-secondary" />
                <span>{movie?.vote_average ? Number(movie.vote_average).toFixed(1) : '—'}</span>
              </div>
              <span className="text-on-surface-variant">•</span>
              <span>{getReleaseYear(movie)}</span>
              <span className="text-on-surface-variant">•</span>
              <span>{formatRuntime(movie?.runtime)}</span>
            </div>

            <p className="font-body-lg text-body-lg text-on-surface/90 line-clamp-3 max-w-2xl mb-space-lg">
              {movie?.overview}
            </p>

            <div className="flex flex-wrap items-center gap-space-md">
              <a
                href="#mood-recommendations"
                className="inline-flex items-center gap-space-sm px-space-lg py-space-sm rounded-full bg-primary-container text-on-primary-container font-label-lg text-label-lg hover:scale-105 transition-transform duration-200 shadow-lg"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Discover Movies</span>
              </a>

              <button
                type="button"
                onClick={() => movie && onMoreInfo(movie)}
                className="inline-flex items-center gap-space-sm px-space-lg py-space-sm rounded-full bg-surface-container-high/75 backdrop-blur-md text-on-surface font-label-lg text-label-lg hover:bg-surface-container-highest transition-colors duration-200 shadow-md"
              >
                <Info className="w-4 h-4" />
                <span>More Info</span>
              </button>

              {movie && (
                <button
                  type="button"
                  onClick={() => toggleWatchlist(movie)}
                  className="inline-flex items-center gap-space-sm px-space-md py-space-sm rounded-full bg-surface-container/75 backdrop-blur-md text-on-surface font-label-lg text-label-lg hover:bg-surface-container-highest transition-colors duration-200"
                >
                  {inWatchlist ? <Check className="w-4 h-4 text-secondary" /> : <Bookmark className="w-4 h-4" />}
                  <span>{inWatchlist ? 'In My List' : 'My List'}</span>
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
