import React, { useState } from 'react';
import { SlidersHorizontal, Sparkles } from 'lucide-react';
import { MOODS, LANGUAGES, GENRES } from '../utils/moodConfig';

export default function MoodSelectorBar({
  selectedMoods,
  onToggleMood,
  filters,
  onChangeFilters,
  onRecommend
}) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <section className="relative z-20 px-space-lg lg:px-space-xl -mt-6 mb-space-xl">
      <div className="inline-flex flex-wrap items-center gap-space-sm p-space-sm rounded-3xl lg:rounded-full bg-surface-container/90 backdrop-blur-xl shadow-xl">
        <span className="px-space-md font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">
          Select Mood
        </span>

        <div className="flex flex-wrap items-center gap-space-xs">
          {MOODS.map((mood) => {
            const active = selectedMoods.includes(mood);
            return (
              <button
                key={mood}
                type="button"
                onClick={() => onToggleMood(mood)}
                className={`px-space-md py-space-xs rounded-full font-label-lg text-label-lg transition-all duration-200 ${
                  active
                    ? 'bg-on-surface text-surface'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {mood}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-space-xs pl-space-xs">
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="inline-flex items-center gap-1.5 px-space-md py-space-xs rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>

          <button
            type="button"
            onClick={onRecommend}
            className="inline-flex items-center gap-1.5 px-space-md py-space-xs rounded-full bg-primary-container text-on-primary-container font-label-md text-label-md hover:scale-105 transition-transform"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Recommend</span>
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="mt-space-md p-space-md rounded-xl bg-surface-container/95 backdrop-blur-xl border border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-space-md max-w-5xl">
          <label className="flex flex-col gap-1">
            <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Language</span>
            <select
              value={filters.language}
              onChange={(e) => onChangeFilters({ ...filters, language: e.target.value })}
              className="px-3 py-2 rounded-lg bg-surface-container-high text-on-surface text-body-sm outline-none"
            >
              {LANGUAGES.map((l) => (
                <option key={l.value} value={l.value}>{l.label}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Genre</span>
            <select
              value={filters.genre}
              onChange={(e) => onChangeFilters({ ...filters, genre: e.target.value })}
              className="px-3 py-2 rounded-lg bg-surface-container-high text-on-surface text-body-sm outline-none"
            >
              {GENRES.map((g) => (
                <option key={g.value} value={g.value}>{g.label}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Runtime</span>
            <select
              value={filters.runtime}
              onChange={(e) => onChangeFilters({ ...filters, runtime: e.target.value })}
              className="px-3 py-2 rounded-lg bg-surface-container-high text-on-surface text-body-sm outline-none"
            >
              <option value="">Any Length</option>
              <option value="short">Under 100 min</option>
              <option value="medium">100–140 min</option>
              <option value="long">140+ min (Epic)</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Release Period</span>
            <select
              value={filters.releasePeriod}
              onChange={(e) => onChangeFilters({ ...filters, releasePeriod: e.target.value })}
              className="px-3 py-2 rounded-lg bg-surface-container-high text-on-surface text-body-sm outline-none"
            >
              <option value="">Any Era</option>
              <option value="recent">2020 – Present</option>
              <option value="2010s">2010 – 2019</option>
              <option value="classic">Pre-2010 Classics</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Preference</span>
            <select
              value={filters.viewingPreference}
              onChange={(e) => onChangeFilters({ ...filters, viewingPreference: e.target.value })}
              className="px-3 py-2 rounded-lg bg-surface-container-high text-on-surface text-body-sm outline-none"
            >
              <option value="">Balanced</option>
              <option value="critically-acclaimed">Critically Acclaimed</option>
              <option value="crowd-pleasers">Crowd Pleasers</option>
              <option value="hidden-gems">Hidden Gems</option>
            </select>
          </label>
        </div>
      )}
    </section>
  );
}
