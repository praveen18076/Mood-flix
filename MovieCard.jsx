import React from 'react';
import { motion } from 'framer-motion';
import { Star, Bookmark, Check, Info } from 'lucide-react';
import { TMDB_IMG_POSTER, formatRuntime, getReleaseYear } from '../utils/moodConfig';
import { useAuth } from '../context/AuthContext';

export default function MovieCard({ movie, onSelect, onMoreInfo }) {
  const { watchlist, toggleWatchlist } = useAuth();
  const inWatchlist = watchlist.some((m) => (m.movieId || m.id) === (movie.movieId || movie.id));
  const posterUrl = movie.poster_path
    ? movie.poster_path.startsWith('http')
      ? movie.poster_path
      : `${TMDB_IMG_POSTER}${movie.poster_path}`
    : '';

  return (
    <motion.article
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      onClick={() => onSelect(movie)}
      className="movie-card group relative aspect-[2/3] rounded-lg overflow-hidden bg-surface-container shadow-md cursor-pointer"
    >
      {posterUrl ? (
        <img
          src={posterUrl}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-surface-container-high flex items-center justify-center p-4 text-center text-on-surface-variant font-headline-sm">
          {movie.title}
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

      <div className="absolute top-space-sm right-space-sm inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container-lowest/80 backdrop-blur-md font-label-sm text-label-sm text-on-surface">
        <Star className="w-3.5 h-3.5 text-secondary fill-secondary" />
        <span>{movie.vote_average ? Number(movie.vote_average).toFixed(1) : '—'}</span>
      </div>

      <div className="absolute top-space-sm left-space-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          type="button"
          aria-label="Toggle Watchlist"
          onClick={(e) => {
            e.stopPropagation();
            toggleWatchlist(movie);
          }}
          className="p-1.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-on-surface hover:bg-primary-container transition-colors"
        >
          {inWatchlist ? <Check className="w-3.5 h-3.5 text-secondary" /> : <Bookmark className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          aria-label="Movie Details"
          onClick={(e) => {
            e.stopPropagation();
            onMoreInfo(movie);
          }}
          className="p-1.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-on-surface hover:bg-primary-container transition-colors"
        >
          <Info className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="absolute bottom-0 inset-x-0 p-space-md">
        <h3 className="font-headline-sm text-headline-sm text-on-surface truncate">{movie.title}</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          {getReleaseYear(movie)} • {formatRuntime(movie.runtime)}
        </p>
      </div>
    </motion.article>
  );
}
