import Link from 'next/link';
import MovieCard from './MovieCard';

export default function Row({ title, subtitle, items = [], href }) {
  const movies = items.filter(Boolean);
  if (!movies.length) return null;

  return (
    <section className="row">
      <div className="row-head">
        <div>
          <h2 className="row-title">{title}</h2>
          {subtitle ? <p className="row-sub">{subtitle}</p> : null}
        </div>
        {href ? (
          <Link href={href} className="row-more">
            عرض الكل
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </Link>
        ) : null}
      </div>
      <div className="row-track">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
