import React, { useEffect, useState } from 'react';
import { Search, X, Star } from 'lucide-react';
import { movieApi } from '../services/api';
import { TMDB_IMG_POSTER, getReleaseYear } from '../utils/moodConfig';

export default function SearchModal({ open, onClose, onSelectMovie }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const t = setTimeout(() => {
      setLoading(true);
      movieApi
        .search(query.trim())
        .then(setResults)
        .catch(() => setResults([]))
        .finally(() => setLoading(false));
    }, 350);
    return () => clearTimeout(t);
  }, [query, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 p-4">
      <div className="w-full max-w-2xl rounded-xl bg-surface-container-low border border-white/10 p-space-lg shadow-2xl">
        <div className="flex items-center gap-3 pb-3 border-b border-white/10">
          <Search className="w-5 h-5 text-on-surface-variant" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any movie on TMDB..."
            className="flex-1 bg-transparent text-on-surface placeholder:text-on-surface-variant outline-none text-body-lg"
          />
          <button type="button" onClick={onClose} className="p-1 text-on-surface-variant hover:text-on-surface">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 max-h-[60vh] overflow-y-auto space-y-2">
          {loading && <p className="text-body-sm text-on-surface-variant">Searching TMDB...</p>}
          {!loading && query && results.length === 0 && (
            <p className="text-body-sm text-on-surface-variant">No results found for “{query}”.</p>
          )}
          {results.map((movie) => (
            <button
              key={movie.id}
              type="button"
              onClick={() => {
                onSelectMovie(movie);
                onClose();
              }}
              className="w-full flex items-center gap-4 p-2 rounded-lg hover:bg-surface-container-high text-left transition-colors"
            >
              {movie.poster_path ? (
                <img
                  src={`${TMDB_IMG_POSTER}${movie.poster_path}`}
                  alt={movie.title}
                  className="w-12 h-16 object-cover rounded"
                />
              ) : (
                <div className="w-12 h-16 rounded bg-surface-container" />
              )}
              <div className="flex-1 min-w-0">
                <div className="font-headline-sm text-on-surface truncate">{movie.title}</div>
                <div className="text-body-sm text-on-surface-variant flex items-center gap-2">
                  <span>{getReleaseYear(movie)}</span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-secondary fill-secondary" />
                    {movie.vote_average ? Number(movie.vote_average).toFixed(1) : '—'}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
