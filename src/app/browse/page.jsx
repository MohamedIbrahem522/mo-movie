import MovieCard from '@/components/MovieCard';
import {
  getTrending,
  getTopRated,
  getNowPlaying,
  getArabicMovies,
  getEgyptianMovies,
  getAnimation,
} from '@/lib/tmdb';

export const revalidate = 3600;

const TYPES = {
  trending: {
    title: 'الأكثر رواجاً الأسبوع ده',
    sub: 'أفلام الناس بتدور عليها وتتفرج عليها أكتر خلال الأسبوع',
    load: getTrending,
  },
  arabic: {
    title: 'أفلام عربية',
    sub: 'أفلام من مصر والخليج والشام وشمال أفريقيا، مرتبة حسب الشهرة',
    load: getArabicMovies,
  },
  egyptian: {
    title: 'سينما مصرية',
    sub: 'أفلام مصرية من كل الأجيال، مرتبة حسب الشهرة',
    load: getEgyptianMovies,
  },
  'top-rated': {
    title: 'الأعلى تقييماً على الإطلاق',
    sub: 'أعلى أفلام في تقييمات TMDB',
    load: getTopRated,
  },
  'now-playing': {
    title: 'يُعرض حالياً',
    sub: 'أفلام لسه في السينمات',
    load: getNowPlaying,
  },
  animation: {
    title: 'أنيميشن للعيلة',
    sub: 'أفلام أنيميشن مرتبة حسب الشهرة',
    load: getAnimation,
  },
};

export async function generateMetadata({ searchParams }) {
  const type = TYPES[searchParams?.type] || TYPES.trending;
  return { title: `${type.title} — Mo Movie` };
}

export default async function Browse({ searchParams }) {
  const type = TYPES[searchParams?.type] || TYPES.trending;
  const items = await type.load();

  return (
    <>
      <div className="page-head">
        <h1 className="page-title">{type.title}</h1>
        <p className="page-sub">{type.sub}</p>
      </div>
      <div className="grid">
        {items.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </>
  );
}
