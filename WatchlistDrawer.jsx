import React, { useState } from 'react';
import { X, Trash2, Calendar, Clock, Bookmark } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { TMDB_IMG_POSTER } from '../utils/moodConfig';

export default function WatchlistDrawer({ open, onClose, onSelectMovie }) {
  const { watchlist, recentlyViewed, weekendPlan, toggleWatchlist, removeFromWeekendPlan } = useAuth();
  const [tab, setTab] = useState('watchlist');

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-surface-container-low h-full p-space-lg overflow-y-auto border-l border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-headline-md text-on-surface">Your Cinema Hub</h2>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-surface-container-high">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2 mb-6">
          {[
            { id: 'watchlist', label: 'My List', icon: Bookmark },
            { id: 'recent', label: 'Recent', icon: Clock },
            { id: 'planner', label: 'Weekend Plan', icon: Calendar }
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-full text-label-md transition-colors ${
                  tab === t.id
                    ? 'bg-on-surface text-surface'
                    : 'bg-surface-container-high text-on-surface-variant'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {tab === 'watchlist' && (
          <div className="space-y-3">
            {watchlist.length === 0 ? (
              <p className="text-body-sm text-on-surface-variant">Your watchlist is empty. Save movies to watch later.</p>
            ) : (
              watchlist.map((m) => (
                <div key={m.movieId || m.id} className="flex items-center gap-3 p-2 rounded-lg bg-surface-container">
                  {m.poster_path && (
                    <img src={`${TMDB_IMG_POSTER}${m.poster_path}`} alt={m.title} className="w-12 h-16 rounded object-cover" />
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onSelectMovie({ ...m, id: m.movieId || m.id });
                      onClose();
                    }}
                    className="flex-1 text-left font-label-lg text-on-surface truncate"
                  >
                    {m.title}
                  </button>
                  <button type="button" onClick={() => toggleWatchlist(m)} className="p-1.5 text-on-surface-variant hover:text-error">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'recent' && (
          <div className="space-y-3">
            {recentlyViewed.length === 0 ? (
              <p className="text-body-sm text-on-surface-variant">No recently viewed movies yet.</p>
            ) : (
              recentlyViewed.map((m) => (
                <button
                  key={m.movieId || m.id}
                  type="button"
                  onClick={() => {
                    onSelectMovie({ ...m, id: m.movieId || m.id });
                    onClose();
                  }}
                  className="w-full flex items-center gap-3 p-2 rounded-lg bg-surface-container text-left hover:bg-surface-container-high"
                >
                  {m.poster_path && (
                    <img src={`${TMDB_IMG_POSTER}${m.poster_path}`} alt={m.title} className="w-12 h-16 rounded object-cover" />
                  )}
                  <span className="font-label-lg text-on-surface truncate">{m.title}</span>
                </button>
              ))
            )}
          </div>
        )}

        {tab === 'planner' && (
          <div className="space-y-5">
            {['Friday', 'Saturday', 'Sunday'].map((day) => {
              const items = weekendPlan.filter((p) => p.day === day);
              return (
                <div key={day}>
                  <h3 className="font-label-lg text-secondary mb-2">{day} Night</h3>
                  {items.length === 0 ? (
                    <p className="text-body-sm text-on-surface-variant">No movie scheduled.</p>
                  ) : (
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={item.movieId} className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container">
                          <span className="text-body-md text-on-surface truncate">{item.title}</span>
                          <button
                            type="button"
                            onClick={() => removeFromWeekendPlan(day, item.movieId)}
                            className="p-1 text-on-surface-variant hover:text-error"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
