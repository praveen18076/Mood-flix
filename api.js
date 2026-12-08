import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 15000
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('moodflix_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const movieApi = {
  trending: () => api.get('/movies/trending').then((r) => r.data.results),
  popular: () => api.get('/movies/popular').then((r) => r.data.results),
  topRated: () => api.get('/movies/top-rated').then((r) => r.data.results),
  search: (q) => api.get('/movies/search', { params: { q } }).then((r) => r.data.results),
  discoverByMood: (params) => api.get('/movies/discover', { params }).then((r) => r.data.results),
  weekendSpecial: (category) =>
    api.get('/movies/weekend-special', { params: { category } }).then((r) => r.data.results),
  surprise: (excludeId) =>
    api.get('/movies/surprise', { params: excludeId ? { exclude: excludeId } : {} }).then((r) => r.data.movie),
  details: (id) => api.get(`/movies/${id}`).then((r) => r.data)
};

export const authApi = {
  login: (payload) => api.post('/auth/login', payload).then((r) => r.data),
  register: (payload) => api.post('/auth/register', payload).then((r) => r.data),
  me: () => api.get('/auth/me').then((r) => r.data.user)
};

export const userApi = {
  getWatchlist: () => api.get('/user/watchlist').then((r) => r.data.items),
  addWatchlist: (movie) => api.post('/user/watchlist', movie).then((r) => r.data.item),
  removeWatchlist: (movieId) => api.delete(`/user/watchlist/${movieId}`).then((r) => r.data),
  getRecentlyViewed: () => api.get('/user/recently-viewed').then((r) => r.data.items),
  addRecentlyViewed: (movie) => api.post('/user/recently-viewed', movie).then((r) => r.data.item),
  getWeekendPlan: () => api.get('/user/weekend-plan').then((r) => r.data.items),
  addWeekendPlan: (payload) => api.post('/user/weekend-plan', payload).then((r) => r.data.item),
  removeWeekendPlan: (day, movieId) =>
    api.delete(`/user/weekend-plan/${day}/${movieId}`).then((r) => r.data),
  getMovieRating: (movieId) => api.get(`/user/ratings/${movieId}`).then((r) => r.data.rating),
  saveMovieRating: (movieId, payload) => api.put(`/user/ratings/${movieId}`, payload).then((r) => r.data.rating)
};
