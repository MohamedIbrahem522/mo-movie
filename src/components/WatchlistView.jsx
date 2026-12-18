'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { readWatchlist, removeSaved, WATCHLIST_EVENT } from '@/lib/watchlist';
import { posterUrl } from '@/lib/tmdb';

export default function WatchlistView() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    const sync = () => setItems(readWatchlist());
    sync();
    window.addEventListener(WATCHLIST_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(WATCHLIST_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  if (items === null) {
    return (
      <div className="skeleton-row">
        <div className="skeleton-cards">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div className="skeleton-card" key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="empty">
        <h2>قائمتك لسه فاضية</h2>
        <p>
          اضغط «أضف لقائمتي» على أي فيلم وهيتحفظ في المتصفح بتاعك على الجهاز ده، وترجع تلاقيه هنا في أي
          وقت من غير حساب ولا تسجيل.
        </p>
        <Link href="/" className="btn btn-primary">
          اتفرج على الأفلام
        </Link>
      </div>
    );
  }

  return (
    <div className="grid">
      {items.map((movie) => {
        const poster = posterUrl(movie.poster_path);
        const year = (movie.release_date || '').slice(0, 4);
        return (
          <div className="card" key={movie.id}>
            <Link href={`/movie/${movie.id}`} className="card-poster">
              {poster ? (
                <img src={poster} alt={movie.title} loading="lazy" />
              ) : (
                <div className="card-fallback">{movie.title}</div>
              )}
              {movie.vote_average ? (
                <span className="card-rating">★ {Number(movie.vote_average).toFixed(1)}</span>
              ) : null}
            </Link>
            <h3 className="card-title">
              <Link href={`/movie/${movie.id}`}>{movie.title}</Link>
            </h3>
            {year ? <p className="card-year">{year}</p> : null}
            <button
              type="button"
              className="btn btn-ghost"
              style={{ marginTop: 8, padding: '7px 14px', fontSize: 12.5 }}
              onClick={() => removeSaved(movie.id)}
            >
              شيل من القائمة
            </button>
          </div>
        );
      })}
    </div>
  );
}
