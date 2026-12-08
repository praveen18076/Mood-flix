import React, { createContext, useContext, useEffect, useState } from 'react';
import { authApi, userApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('moodflix_watchlist') || '[]');
    } catch {
      return [];
    }
  });
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('moodflix_recent') || '[]');
    } catch {
      return [];
    }
  });
  const [weekendPlan, setWeekendPlan] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('moodflix_plan') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const token = localStorage.getItem('moodflix_token');
    if (!token) return;
    authApi
      .me()
      .then(async (u) => {
        setUser(u);
        const [wl, rv, wp] = await Promise.all([
          userApi.getWatchlist(),
          userApi.getRecentlyViewed(),
          userApi.getWeekendPlan()
        ]);
        setWatchlist(wl);
        setRecentlyViewed(rv);
        setWeekendPlan(wp);
      })
      .catch(() => localStorage.removeItem('moodflix_token'));
  }, []);

  const persistLocal = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota errors
    }
  };

  const toggleWatchlist = async (movie) => {
    const movieId = movie.movieId || movie.id;
    const exists = watchlist.some((m) => (m.movieId || m.id) === movieId);
    if (exists) {
      const next = watchlist.filter((m) => (m.movieId || m.id) !== movieId);
      setWatchlist(next);
      persistLocal('moodflix_watchlist', next);
      if (user) await userApi.removeWatchlist(movieId).catch(() => {});
    } else {
      const entry = {
        movieId,
        title: movie.title,
        poster_path: movie.poster_path || '',
        backdrop_path: movie.backdrop_path || '',
        release_date: movie.release_date || '',
        vote_average: movie.vote_average || 0,
        runtime: movie.runtime || 0,
        genres: movie.genres || [],
        overview: movie.overview || '',
        tagline: movie.tagline || ''
      };
      const next = [entry, ...watchlist];
      setWatchlist(next);
      persistLocal('moodflix_watchlist', next);
      if (user) await userApi.addWatchlist(entry).catch(() => {});
    }
  };

  const recordRecentlyViewed = async (movie) => {
    const movieId = movie.movieId || movie.id;
    const entry = {
      movieId,
      title: movie.title,
      poster_path: movie.poster_path || '',
      backdrop_path: movie.backdrop_path || '',
      release_date: movie.release_date || '',
      vote_average: movie.vote_average || 0,
      runtime: movie.runtime || 0
    };
    const next = [entry, ...recentlyViewed.filter((m) => (m.movieId || m.id) !== movieId)].slice(0, 12);
    setRecentlyViewed(next);
    persistLocal('moodflix_recent', next);
    if (user) await userApi.addRecentlyViewed(entry).catch(() => {});
  };

  const addToWeekendPlan = async (day, movie) => {
    const movieId = movie.movieId || movie.id;
    const entry = {
      day,
      movieId,
      title: movie.title,
      poster_path: movie.poster_path || '',
      backdrop_path: movie.backdrop_path || '',
      runtime: movie.runtime || 0,
      vote_average: movie.vote_average || 0
    };
    const next = [...weekendPlan.filter((p) => !(p.day === day && p.movieId === movieId)), entry];
    setWeekendPlan(next);
    persistLocal('moodflix_plan', next);
    if (user) await userApi.addWeekendPlan(entry).catch(() => {});
  };

  const removeFromWeekendPlan = async (day, movieId) => {
    const next = weekendPlan.filter((p) => !(p.day === day && p.movieId === movieId));
    setWeekendPlan(next);
    persistLocal('moodflix_plan', next);
    if (user) await userApi.removeWeekendPlan(day, movieId).catch(() => {});
  };

  const login = async (email, password) => {
    const res = await authApi.login({ email, password });
    localStorage.setItem('moodflix_token', res.token);
    setUser(res.user);
  };

  const register = async (name, email, password) => {
    const res = await authApi.register({ name, email, password });
    localStorage.setItem('moodflix_token', res.token);
    setUser(res.user);
  };

  const logout = () => {
    localStorage.removeItem('moodflix_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        watchlist,
        recentlyViewed,
        weekendPlan,
        toggleWatchlist,
        recordRecentlyViewed,
        addToWeekendPlan,
        removeFromWeekendPlan,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
