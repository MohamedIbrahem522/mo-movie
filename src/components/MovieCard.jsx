import Link from 'next/link';
import { posterUrl, titleOf, yearOf, ratingOf } from '@/lib/tmdb';

export default function MovieCard({ movie }) {
  const title = titleOf(movie);
  const poster = posterUrl(movie.poster_path);
  const year = yearOf(movie);
  const rating = ratingOf(movie);

  return (
    <Link href={`/movie/${movie.id}`} className="card">
      <div className="card-poster">
        {poster ? (
          <img src={poster} alt={title} loading="lazy" />
        ) : (
          <div className="card-fallback">{title}</div>
        )}
        {movie.vote_average ? <span className="card-rating">★ {rating}</span> : null}
      </div>
      <h3 className="card-title">{title}</h3>
      {year ? <p className="card-year">{year}</p> : null}
    </Link>
  );
}
