import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low py-space-xl">
      <div className="w-full px-space-lg lg:px-space-xl flex flex-col sm:flex-row items-center justify-between gap-space-md text-on-surface-variant font-body-sm text-body-sm">
        <span>© 2025 MoodFlix. All rights reserved.</span>
        <div className="flex items-center gap-space-lg">
          <span>Powered by TMDB</span>
          <span>Curated Cinema</span>
        </div>
      </div>
    </footer>
  );
}
