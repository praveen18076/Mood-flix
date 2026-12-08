import React, { useState } from 'react';
import { Film, Search, User, Menu, X, Sparkles, Dices } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({
  activeNav,
  onNavClick,
  onOpenSearch,
  onOpenAuth,
  onOpenWatchlist,
  onSurpriseMe,
  surpriseLoading,
  onOpenRoulette
}) {
  const { user, watchlist } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'discover', label: 'Discover', target: 'hero-section' },
    { id: 'moods', label: 'Moods', target: 'mood-recommendations' },
    { id: 'weekend-special', label: 'Weekend Special', target: 'weekend-special' },
    { id: 'my-list', label: `My List${watchlist.length ? ` (${watchlist.length})` : ''}`, action: onOpenWatchlist }
  ];

  const handleItem = (item) => {
    setMobileOpen(false);
    if (item.action) {
      item.action();
      return;
    }
    onNavClick(item.id);
    const el = document.getElementById(item.target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/75 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 w-full px-space-lg lg:px-space-xl flex items-center justify-between">
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => handleItem(navItems[0])}
            className="flex items-center gap-space-sm text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center shadow-md">
              <Film className="w-4 h-4 text-on-primary-container" />
            </div>
            <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
              MoodFlix
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-space-lg ml-space-xl">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleItem(item)}
                  className={`font-label-lg text-label-lg transition-colors ${
                    isActive
                      ? 'text-on-surface font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-space-sm md:gap-space-md">
          <button
            type="button"
            onClick={onSurpriseMe}
            title={surpriseLoading ? 'Finding a movie' : 'Surprise Me'}
            disabled={surpriseLoading}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors disabled:opacity-60"
          >
            <Sparkles className="w-3.5 h-3.5 text-secondary" />
            <span>{surpriseLoading ? 'Finding…' : 'Surprise Me'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenRoulette}
            title="Movie Roulette"
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
          >
            <Dices className="w-3.5 h-3.5 text-primary" />
            <span>Roulette</span>
          </button>

          <button
            type="button"
            aria-label="Search"
            onClick={onOpenSearch}
            className="p-space-xs rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors flex items-center justify-center"
          >
            <Search className="w-5 h-5" />
          </button>

          <div className="hidden sm:flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-high text-on-surface font-label-md text-label-md">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
            <span>TMDB Live</span>
          </div>

          <button
            type="button"
            onClick={onOpenAuth}
            aria-label={user ? user.name : 'Account'}
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-label-md text-label-md hover:opacity-90 transition-opacity"
          >
            {user ? user.name?.[0]?.toUpperCase() || <User className="w-4 h-4" /> : <User className="w-4 h-4" />}
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden px-space-lg pb-space-md pt-2 bg-surface/95 backdrop-blur-xl border-t border-white/10 flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleItem(item)}
              className="text-left py-2 font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface"
            >
              {item.label}
            </button>
          ))}
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                onSurpriseMe();
              }}
              disabled={surpriseLoading}
              className="flex-1 py-2 rounded-full bg-surface-container-high text-on-surface font-label-md text-label-md"
            >
              {surpriseLoading ? 'Finding…' : 'Surprise Me'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenRoulette();
              }}
              className="flex-1 py-2 rounded-full bg-surface-container-high text-on-surface font-label-md text-label-md"
            >
              Movie Roulette
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
