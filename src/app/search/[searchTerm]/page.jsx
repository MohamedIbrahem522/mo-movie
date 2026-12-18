import Link from 'next/link';
import MovieCard from '@/components/MovieCard';
import { searchMovies } from '@/lib/tmdb';

export const revalidate = 600;

export async function generateMetadata({ params }) {
  const term = decodeURIComponent(params.searchTerm || '');
  return { title: `نتايج البحث عن ${term} — Mo Movie` };
}

export default async function SearchPage({ params }) {
  const term = decodeURIComponent(params.searchTerm || '').trim();
  let results = [];
  try {
    results = await searchMovies(term);
  } catch (e) {
    results = [];
  }
  const movies = results.filter((m) => m.poster_path);

  return (
    <>
      <div className="page-head">
        <h1 className="page-title">نتايج البحث عن «{term}»</h1>
        <p className="page-sub">
          {movies.length ? `${movies.length} فيلم ظاهر في أول صفحة نتايج` : 'مفيش نتايج مطابقة'}
        </p>
      </div>

      {movies.length ? (
        <div className="grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>مفيش فيلم بالاسم ده</h2>
          <p>
            جرّب تكتب الاسم بالعربي أو بالإنجليزي، أو تدوّر بجزء من اسم الفيلم. ولو الفيلم جديد جداً على
            TMDB ممكن مايكونش متضاف لسه.
          </p>
          <Link href="/" className="btn btn-primary">
            رجوع للرئيسية
          </Link>
        </div>
      )}
    </>
  );
}
