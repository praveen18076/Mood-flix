import React from 'react';
import MovieCard from './MovieCard';

export default function MoodRecommendations({
  movies,
  loading,
  selectedMoods,
  onSelectMovie,
  onMoreInfo
}) {
  return (
    <section id="mood-recommendations" className="w-full px-space-lg lg:px-space-xl mb-space-xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-md mb-space-lg">
        <div>
          <span className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-space-xs">
            01 / Curated For Your Mood
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Recommended for Your Mood
          </h2>
        </div>

        <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md">
          <span>Active Mood:</span>
          <span className="text-on-surface font-semibold">
            {selectedMoods.join(' + ')}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-space-md">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="aspect-[2/3] rounded-lg bg-surface-container animate-pulse" />
          ))}
        </div>
      ) : movies.length === 0 ? (
        <div className="p-8 rounded-xl bg-surface-container text-center text-on-surface-variant">
          No movies matched these exact filters. Try broadening your mood or runtime selection.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-space-md">
          {movies.slice(0, 10).map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onSelect={onSelectMovie}
              onMoreInfo={onMoreInfo}
            />
          ))}
        </div>
      )}
    </section>
  );
}
