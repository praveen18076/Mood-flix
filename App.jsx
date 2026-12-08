import React, { useEffect, useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { movieApi } from './services/api';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MoodSelectorBar from './components/MoodSelectorBar';
import MoodRecommendations from './components/MoodRecommendations';
import WeekendSpecial from './components/WeekendSpecial';
import MovieDetailsModal from './components/MovieDetailsModal';
import SearchModal from './components/SearchModal';
import WatchlistDrawer from './components/WatchlistDrawer';
import RouletteModal from './components/RouletteModal';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';

const LAST_FEATURED_MOVIE_KEY = 'moodflix_last_featured_movie_id';

function MoodFlixApp() {
  const [activeNav, setActiveNav] = useState('discover');
  const [selectedMoods, setSelectedMoods] = useState(['Mind-Bending']);
  const [filters, setFilters] = useState({
    language: '',
    genre: '',
    runtime: '',
    releasePeriod: '',
    viewingPreference: ''
  });
  const [moodMovies, setMoodMovies] = useState([]);
  const [moodLoading, setMoodLoading] = useState(true);

  const [weekendCategory, setWeekendCategory] = useState('Mind-Blowing Weekend');
  const [weekendMovies, setWeekendMovies] = useState([]);
  const [weekendLoading, setWeekendLoading] = useState(true);

  const [heroMovie, setHeroMovie] = useState(null);
  const [detailsMovie, setDetailsMovie] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [watchlistOpen, setWatchlistOpen] = useState(false);
  const [rouletteOpen, setRouletteOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [surpriseLoading, setSurpriseLoading] = useState(false);

  const setFeaturedMovie = (movie) => {
    setHeroMovie(movie);
    if (movie?.id) localStorage.setItem(LAST_FEATURED_MOVIE_KEY, String(movie.id));
  };

  const fetchMoodRecommendations = async (moods = selectedMoods, activeFilters = filters, selectFeatured = true) => {
    setMoodLoading(true);
    try {
      const results = await movieApi.discoverByMood({
        moods: moods.join(','),
        ...activeFilters
      });
      setMoodMovies(results);
      if (selectFeatured && results[0]) setFeaturedMovie(results[0]);
      return results;
    } catch (err) {
      console.error('Failed to fetch mood recommendations:', err);
      return [];
    } finally {
      setMoodLoading(false);
    }
  };

  const fetchWeekend = async (category = weekendCategory) => {
    setWeekendLoading(true);
    try {
      const results = await movieApi.weekendSpecial(category);
      setWeekendMovies(results);
    } catch (err) {
      console.error('Failed to fetch weekend special:', err);
    } finally {
      setWeekendLoading(false);
    }
  };

  useEffect(() => {
    const recommendations = fetchMoodRecommendations(['Mind-Bending'], filters, false);
    fetchWeekend('Mind-Blowing Weekend');
    movieApi
      .surprise(localStorage.getItem(LAST_FEATURED_MOVIE_KEY))
      .then((movie) => {
        if (movie) {
          setFeaturedMovie(movie);
          return;
        }
        return recommendations.then((results) => {
          if (results[0]) setFeaturedMovie(results[0]);
        });
      })
      .catch((err) => {
        console.error('Failed to fetch the movie of the day:', err);
        return recommendations.then((results) => {
          if (results[0]) setFeaturedMovie(results[0]);
        });
      });
  }, []);

  const handleToggleMood = (mood) => {
    const exists = selectedMoods.includes(mood);
    let next;
    if (exists && selectedMoods.length > 1) {
      next = selectedMoods.filter((m) => m !== mood);
    } else if (!exists) {
      next = [...selectedMoods, mood];
    } else {
      next = selectedMoods;
    }
    setSelectedMoods(next);
    fetchMoodRecommendations(next, filters);
  };

  const handleSelectWeekendCategory = (category) => {
    setWeekendCategory(category);
    fetchWeekend(category);
  };

  const handleSelectMovie = (movie) => {
    setFeaturedMovie(movie);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSurpriseMe = async () => {
    if (surpriseLoading) return;
    setSurpriseLoading(true);
    const pool = [...moodMovies, ...weekendMovies].filter(
      (movie, index, movies) =>
        movie.id !== heroMovie?.id && movies.findIndex((candidate) => candidate.id === movie.id) === index
    );

    try {
      const movie = await movieApi.surprise(heroMovie?.id);
      if (movie && movie.id !== heroMovie?.id) {
        handleSelectMovie(movie);
        return;
      }
    } catch (err) {
      console.error('Failed to fetch a surprise movie:', err);
    } finally {
      setSurpriseLoading(false);
    }

    if (pool.length) handleSelectMovie(pool[Math.floor(Math.random() * pool.length)]);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Navbar
        activeNav={activeNav}
        onNavClick={setActiveNav}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenWatchlist={() => setWatchlistOpen(true)}
        onSurpriseMe={handleSurpriseMe}
        surpriseLoading={surpriseLoading}
        onOpenRoulette={() => setRouletteOpen(true)}
      />

      <main className="w-full pt-16 bg-surface">
        <HeroSection
          movie={heroMovie}
          activeMood={selectedMoods[0]}
          onMoreInfo={(m) => setDetailsMovie(m)}
        />

        <MoodSelectorBar
          selectedMoods={selectedMoods}
          onToggleMood={handleToggleMood}
          filters={filters}
          onChangeFilters={setFilters}
          onRecommend={() => fetchMoodRecommendations(selectedMoods, filters)}
        />

        <MoodRecommendations
          movies={moodMovies}
          loading={moodLoading}
          selectedMoods={selectedMoods}
          onSelectMovie={handleSelectMovie}
          onMoreInfo={(m) => setDetailsMovie(m)}
        />

        <WeekendSpecial
          activeCategory={weekendCategory}
          onSelectCategory={handleSelectWeekendCategory}
          movies={weekendMovies}
          loading={weekendLoading}
          onSelectMovie={handleSelectMovie}
        />
      </main>

      <Footer />

      <MovieDetailsModal
        movie={detailsMovie}
        onClose={() => setDetailsMovie(null)}
        onOpenAuth={() => setAuthOpen(true)}
        onSelectMovie={(m) => {
          setDetailsMovie(m);
          setHeroMovie(m);
        }}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectMovie={(m) => {
          setHeroMovie(m);
          setDetailsMovie(m);
        }}
      />

      <WatchlistDrawer
        open={watchlistOpen}
        onClose={() => setWatchlistOpen(false)}
        onSelectMovie={(m) => {
          setHeroMovie(m);
          setDetailsMovie(m);
        }}
      />

      <RouletteModal
        open={rouletteOpen}
        onClose={() => setRouletteOpen(false)}
        movies={[...moodMovies, ...weekendMovies]}
        onPickMovie={handleSelectMovie}
      />

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MoodFlixApp />
    </AuthProvider>
  );
}
