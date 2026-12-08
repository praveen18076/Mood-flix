import React, { useState } from 'react';
import { Dices, X, Play } from 'lucide-react';

export default function RouletteModal({ open, onClose, movies, onPickMovie }) {
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);

  if (!open) return null;

  const spin = () => {
    if (!movies.length) return;
    setSpinning(true);
    setTimeout(() => {
      const pick = movies[Math.floor(Math.random() * movies.length)];
      setWinner(pick);
      setSpinning(false);
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-xl bg-surface-container-low border border-white/10 p-space-lg text-center space-y-5">
        <div className="flex justify-between items-center">
          <h2 className="font-headline-md text-on-surface flex items-center gap-2">
            <Dices className="w-5 h-5 text-primary" />
            <span>Movie Roulette</span>
          </h2>
          <button type="button" onClick={onClose} className="p-1 text-on-surface-variant hover:text-on-surface">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-body-md text-on-surface-variant">
          Can’t decide what to watch? Spin the MoodFlix reel to lock in tonight’s feature.
        </p>

        {winner && (
          <div className="p-4 rounded-xl bg-surface-container border border-white/10">
            <div className="font-headline-sm text-on-surface">{winner.title}</div>
            <p className="text-body-sm text-on-surface-variant mt-1 line-clamp-2">{winner.overview}</p>
            <button
              type="button"
              onClick={() => {
                onPickMovie(winner);
                onClose();
              }}
              className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-container text-on-primary-container text-label-md"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Feature in Hero</span>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={spin}
          disabled={spinning}
          className="w-full py-3 rounded-full bg-on-surface text-surface font-label-lg hover:opacity-90 transition-opacity"
        >
          {spinning ? 'Spinning the Reel...' : 'Spin Movie Roulette'}
        </button>
      </div>
    </div>
  );
}
