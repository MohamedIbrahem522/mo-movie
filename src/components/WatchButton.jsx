'use client';

import { useEffect, useState } from 'react';
import { isSaved, toggleSaved } from '@/lib/watchlist';
import { posterUrl, titleOf, yearOf, ratingOf } from '@/lib/tmdb';

export default function WatchButton({ movie, variant = 'ghost' }) {
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSaved(isSaved(movie.id));
    setReady(true);
  }, [movie.id]);

  const onClick = () => {
    const payload = {
      id: movie.id,
      title: titleOf(movie),
      poster_path: movie.poster_path || null,
      release_date: movie.release_date || '',
      vote_average: movie.vote_average || 0,
      overview: movie.overview || '',
    };
    setSaved(toggleSaved(payload));
  };

  const className = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'}${saved ? ' is-saved' : ''}`;

  return (
    <button type="button" className={className} onClick={onClick} aria-pressed={saved}>
      {saved ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
          <path d="M4 12.5l5 5L20 6.5" />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      )}
      {ready && saved ? 'في قائمتي' : 'أضف لقائمتي'}
    </button>
  );
}
