import React, { useEffect, useState } from 'react';
import { X, Star, Clock, Calendar, Bookmark, Check, Play, Plus } from 'lucide-react';
import { movieApi, userApi } from '../services/api';
import { TMDB_IMG_ORIGINAL, TMDB_IMG_POSTER, formatRuntime } from '../utils/moodConfig';
import { useAuth } from '../context/AuthContext';

export default function MovieDetailsModal({ movie, onClose, onOpenAuth, onSelectMovie }) {
  const { user, watchlist, toggleWatchlist, addToWeekendPlan, recordRecentlyViewed } = useAuth();
  const [details, setDetails] = useState(() => movie || {});
  const [loading, setLoading] = useState(true);
  const [showTrailer, setShowTrailer] = useState(false);
  const [savedRating, setSavedRating] = useState(null);
  const [selectedRating, setSelectedRating] = useState(null);
  const [ratingSaving, setRatingSaving] = useState(false);
  const [ratingError, setRatingError] = useState('');
  const userId = user?.id || user?._id;

  useEffect(() => {
    if (!movie?.id) return;
    setDetails(movie);
    setLoading(true);
    setShowTrailer(false);
    recordRecentlyViewed(movie);
    movieApi
      .details(movie.id)
      .then((data) => setDetails(data))
      .catch(() => setDetails(movie))
      .finally(() => setLoading(false));
  }, [movie?.id]);

  useEffect(() => {
    setSavedRating(null);
    setSelectedRating(null);
    setRatingError('');
    if (!movie?.id || !user) return undefined;

    let active = true;
    userApi
      .getMovieRating(movie.id)
      .then((rating) => {
        if (!active) return;
        setSavedRating(rating);
        setSelectedRating(rating);
      })
      .catch((err) => {
        console.error('Failed to load movie rating:', err);
        if (active) setRatingError('Could not load your saved rating. Please try again.');
      });

    return () => {
      active = false;
    };
  }, [movie?.id, userId]);

  if (!movie) return null;

  const inWatchlist = watchlist.some((m) => (m.movieId || m.id) === (details.movieId || details.id));
  const videos = details.videos?.results || [];
  const trailer =
    videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official && v.iso_639_1 === 'en') ||
    videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer') ||
    videos.find((v) => v.site === 'YouTube' && v.type === 'Teaser');
  const cast = (details.credits?.cast || []).slice(0, 6);
  const director = (details.credits?.crew || []).find((c) => c.job === 'Director');
  const similar = (details.similar?.results || details.recommendations?.results || []).slice(0, 4);

  const saveRating = async () => {
    if (!user) {
      onOpenAuth();
      return;
    }
    if (!Number.isInteger(selectedRating) || ratingSaving) return;

    setRatingSaving(true);
    setRatingError('');
    try {
      const rating = await userApi.saveMovieRating(movie.id, { title: details.title || movie.title, rating: selectedRating });
      setSavedRating(rating);
      setSelectedRating(rating);
    } catch (err) {
      console.error('Failed to save movie rating:', err);
      setRatingError(err.response?.data?.error || 'Could not save your rating. Please try again.');
    } finally {
      setRatingSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start sm:items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[calc(100dvh-2rem)] rounded-xl bg-surface-container-low border border-white/10 overflow-y-auto overflow-x-hidden overscroll-contain shadow-2xl sm:my-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-surface-container-lowest/80 text-on-surface hover:bg-primary-container transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Backdrop / Trailer */}
        <div className="relative aspect-video bg-surface-container-lowest">
          {showTrailer && trailer ? (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
              title={`${details.title} Trailer`}
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          ) : (
            <>
              {details.backdrop_path && (
                <img
                  src={`${TMDB_IMG_ORIGINAL}${details.backdrop_path}`}
                  alt={details.title}
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/40 to-transparent" />
              {trailer && (
                <button
                  type="button"
                  onClick={() => setShowTrailer(true)}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
                >
                  <Play className="w-7 h-7 fill-current ml-0.5" />
                </button>
              )}
            </>
          )}
        </div>

        <div className="p-space-lg space-y-6">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">{details.title}</h2>
            {details.tagline && (
              <p className="italic text-on-surface-variant mt-1">“{details.tagline}”</p>
            )}
            <div className="flex flex-wrap items-center gap-4 mt-3 text-label-md text-on-surface-variant">
              <span className="inline-flex items-center gap-1 text-on-surface font-semibold">
                <Star className="w-4 h-4 text-secondary fill-secondary" />
                <span>TMDB {details.vote_average ? Number(details.vote_average).toFixed(1) : '—'}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {formatRuntime(details.runtime)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {details.release_date || '—'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(details.genres || []).map((g) => (
                  <span
                    key={g.id || g}
                    className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface text-label-sm"
                  >
                    {g.name || g}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className="font-body-lg text-on-surface/90 leading-relaxed">{details.overview}</p>

          <section aria-labelledby="your-rating-heading" className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 id="your-rating-heading" className="font-headline-sm text-on-surface">
                Your rating
              </h3>
              {savedRating !== null && (
                <span className="text-label-md text-on-surface-variant">Saved: {savedRating}/10</span>
              )}
            </div>
            {user ? (
              <>
                <div role="group" aria-label="Rate this movie from 1 to 10" className="flex flex-wrap gap-2">
                  {Array.from({ length: 10 }, (_, index) => index + 1).map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      aria-label={`Rate ${rating} out of 10`}
                      aria-pressed={selectedRating === rating}
                      onClick={() => setSelectedRating(rating)}
                      className={`w-10 h-10 rounded-full font-label-md transition-colors ${
                        selectedRating === rating
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'
                      }`}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={saveRating}
                  disabled={!Number.isInteger(selectedRating) || ratingSaving || selectedRating === savedRating}
                  className="px-4 py-2 rounded-full bg-surface-container-high text-on-surface font-label-md disabled:opacity-50"
                >
                  {ratingSaving ? 'Saving…' : selectedRating === savedRating ? 'Rating saved' : 'Save rating'}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="px-4 py-2 rounded-full bg-surface-container-high text-on-surface font-label-md hover:bg-surface-container-highest"
              >
                Sign in to rate this movie
              </button>
            )}
            {ratingError && <p role="alert" className="text-body-sm text-error">{ratingError}</p>}
          </section>

          <div className="flex flex-wrap items-center gap-3">
            {trailer ? (
              <button
                type="button"
                onClick={() => setShowTrailer((show) => !show)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary-container font-label-lg"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{showTrailer ? 'Stop Trailer' : 'Watch Trailer'}</span>
              </button>
            ) : (
              <span className="px-4 py-2 text-label-md text-on-surface-variant">
                {loading ? 'Loading trailer…' : 'Trailer unavailable'}
              </span>
            )}

            <button
              type="button"
              onClick={() => toggleWatchlist(details)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary-container font-label-lg"
            >
              {inWatchlist ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              <span>{inWatchlist ? 'Saved to My List' : 'Add to My List'}</span>
            </button>

            {['Friday', 'Saturday', 'Sunday'].map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => addToWeekendPlan(day, details)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest text-label-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Plan {day}</span>
              </button>
            ))}
          </div>

          {!loading && (director || cast.length > 0) && (
            <div>
              <h3 className="font-headline-sm text-on-surface mb-2">Cast & Crew</h3>
              {director && (
                <p className="text-body-sm text-on-surface-variant mb-2">
                  Directed by <span className="text-on-surface font-medium">{director.name}</span>
                </p>
              )}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {cast.map((person) => (
                  <div key={person.id} className="p-2.5 rounded-lg bg-surface-container">
                    <div className="font-label-md text-on-surface truncate">{person.name}</div>
                    <div className="text-body-sm text-on-surface-variant truncate">{person.character}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {similar.length > 0 && (
            <div>
              <h3 className="font-headline-sm text-on-surface mb-3">Similar Movies</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {similar.map((sim) => (
                  <button
                    key={sim.id}
                    type="button"
                    onClick={() => onSelectMovie(sim)}
                    className="text-left group rounded-lg overflow-hidden bg-surface-container hover:ring-1 hover:ring-white/20 transition-all"
                  >
                    {sim.poster_path && (
                      <img
                        src={`${TMDB_IMG_POSTER}${sim.poster_path}`}
                        alt={sim.title}
                        className="w-full aspect-[2/3] object-cover"
                      />
                    )}
                    <div className="p-2 text-label-md text-on-surface truncate">{sim.title}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
