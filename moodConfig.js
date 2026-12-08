export const TMDB_IMG_ORIGINAL = 'https://image.tmdb.org/t/p/original';
export const TMDB_IMG_POSTER = 'https://image.tmdb.org/t/p/w500';
export const TMDB_IMG_BACKDROP = 'https://image.tmdb.org/t/p/w1280';

export const MOODS = [
  'Happy',
  'Sad',
  'Romantic',
  'Thriller',
  'Mind-Bending',
  'Adventure',
  'Motivational',
  'Nostalgic',
  'Horror',
  'Relaxed'
];

export const WEEKEND_CATEGORIES = [
  'Friday Night Thrillers',
  'Saturday Movie Marathon',
  'Sunday Comfort Movies',
  'Date Night Specials',
  'Family Movie Night',
  'Mind-Blowing Weekend',
  'Underrated Masterpieces'
];

export const LANGUAGES = [
  { value: '', label: 'All Languages' },
  { value: 'en', label: 'English' },
  { value: 'ko', label: 'Korean' },
  { value: 'ja', label: 'Japanese' },
  { value: 'fr', label: 'French' },
  { value: 'hi', label: 'Hindi' },
  { value: 'es', label: 'Spanish' }
];

export const GENRES = [
  { value: '', label: 'Any Genre' },
  { value: '878', label: 'Sci-Fi' },
  { value: '53', label: 'Thriller' },
  { value: '35', label: 'Comedy' },
  { value: '10749', label: 'Romance' },
  { value: '18', label: 'Drama' },
  { value: '12', label: 'Adventure' },
  { value: '27', label: 'Horror' },
  { value: '16', label: 'Animation' },
  { value: '9648', label: 'Mystery' }
];

export function formatRuntime(minutes) {
  if (!minutes || Number.isNaN(Number(minutes))) return '2h 00m';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m`;
}

export function getReleaseYear(movie) {
  return (movie?.release_date || '').slice(0, 4) || movie?.year || '—';
}
