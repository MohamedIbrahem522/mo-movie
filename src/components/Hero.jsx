import Link from 'next/link';
import WatchButton from './WatchButton';
import { backdropUrl, titleOf, overviewOf, yearOf, ratingOf, genresOf } from '@/lib/tmdb';

export default function Hero({ movie }) {
  const backdrop = backdropUrl(movie.backdrop_path || movie.poster_path, 'w1280');
  const genres = genresOf(movie).slice(0, 3);
  const year = yearOf(movie);

  return (
    <section className="hero">
      {backdrop ? <div className="hero-bg" style={{ backgroundImage: `url(${backdrop})` }} /> : null}
      <div className="hero-inner">
        <div className="hero-content">
          <span className="kicker">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13 2L4.5 13.5H11l-1 8.5L20 10h-6.5L13 2z" />
            </svg>
            مختار النهاردة
          </span>
          <h1 className="hero-title">{titleOf(movie)}</h1>
          <div className="hero-meta">
            {movie.vote_average ? <span className="hero-rating">★ {ratingOf(movie)}</span> : null}
            {year ? <span>{year}</span> : null}
            {genres.length ? (
              <>
                <span className="dot" />
                <span>{genres.join(' • ')}</span>
              </>
            ) : null}
          </div>
          <p className="hero-overview">{overviewOf(movie)}</p>
          <div className="hero-actions">
            <Link href={`/movie/${movie.id}`} className="btn btn-primary">
              التفاصيل
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <WatchButton movie={movie} />
          </div>
        </div>
      </div>
    </section>
  );
}
