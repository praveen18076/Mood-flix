import React from 'react';
import { Star } from 'lucide-react';
import {
  WEEKEND_CATEGORIES,
  TMDB_IMG_BACKDROP,
  formatRuntime,
  getReleaseYear
} from '../utils/moodConfig';

export default function WeekendSpecial({
  activeCategory,
  onSelectCategory,
  movies,
  loading,
  onSelectMovie
}) {
  return (
    <section id="weekend-special" className="w-full px-space-lg lg:px-space-xl pb-space-xl">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md mb-space-lg">
        <div>
          <span className="block font-label-sm text-label-sm uppercase tracking-widest text-secondary mb-space-xs">
            02 / Weekend Special
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Curated Double Features
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-space-xs p-space-xs rounded-2xl lg:rounded-full bg-surface-container">
          {WEEKEND_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-space-md py-space-xs rounded-full font-label-md text-label-md transition-all duration-200 ${
                  active
                    ? 'bg-on-surface text-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="aspect-video rounded-xl bg-surface-container animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {movies.slice(0, 3).map((movie) => {
            const imgUrl = movie.backdrop_path
              ? movie.backdrop_path.startsWith('http')
                ? movie.backdrop_path
                : `${TMDB_IMG_BACKDROP}${movie.backdrop_path}`
              : '';
            return (
              <article
                key={movie.id}
                onClick={() => onSelectMovie(movie)}
                className="weekend-card group relative aspect-video rounded-xl overflow-hidden bg-surface-container shadow-lg cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              >
                {imgUrl && (
                  <img
                    src={imgUrl}
                    alt={movie.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/40 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-space-lg flex items-end justify-between gap-space-md">
                  <div className="min-w-0">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary">
                      {getReleaseYear(movie)} • {formatRuntime(movie.runtime)}
                    </span>
                    <h3 className="font-headline-md text-headline-md text-on-surface truncate">
                      {movie.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-1">
                      {movie.tagline || movie.overview}
                    </p>
                  </div>
                  <div className="shrink-0 inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container-high/80 backdrop-blur-md font-label-md text-label-md text-on-surface">
                    <Star className="w-4 h-4 text-secondary fill-secondary" />
                    <span>{movie.vote_average ? Number(movie.vote_average).toFixed(1) : '—'}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
