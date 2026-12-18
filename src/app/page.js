import Hero from '@/components/Hero';
import Row from '@/components/Row';
import {
  getTrending,
  getTopRated,
  getNowPlaying,
  getArabicMovies,
  getEgyptianMovies,
  getAnimation,
} from '@/lib/tmdb';

export const revalidate = 3600;

export default async function Home() {
  const [trending, arabic, egyptian, topRated, nowPlaying, animation] = await Promise.all([
    getTrending(),
    getArabicMovies(),
    getEgyptianMovies(),
    getTopRated(),
    getNowPlaying(),
    getAnimation(),
  ]);

  const featured =
    trending.find((m) => m.backdrop_path && (m.overview || '').length > 80) ||
    trending.find((m) => m.backdrop_path) ||
    trending[0];

  return (
    <>
      {featured ? <Hero movie={featured} /> : null}
      <Row
        title="الأكثر رواجاً الأسبوع ده"
        subtitle="اللي الناس بتتفرج عليه وبتدور عليه أكتر"
        items={trending}
        href="/browse?type=trending"
      />
      <Row
        title="أفلام عربية"
        subtitle="من مصر والخليج والشام وشمال أفريقيا"
        items={arabic}
        href="/browse?type=arabic"
      />
      <Row
        title="سينما مصرية"
        subtitle="أفلام مصرية من كل الأجيال"
        items={egyptian}
        href="/browse?type=egyptian"
      />
      <Row
        title="الأعلى تقييماً على الإطلاق"
        subtitle="أفلام شايلها النقاد والجمهور في مكانة عالية"
        items={topRated}
        href="/browse?type=top-rated"
      />
      <Row
        title="يُعرض حالياً"
        subtitle="أفلام لسه في السينمات"
        items={nowPlaying}
        href="/browse?type=now-playing"
      />
      <Row
        title="أنيميشن للعيلة"
        subtitle="حاجات تتحضر مع الأطفال أو تتفرج عليها لوحدك"
        items={animation}
        href="/browse?type=animation"
      />
    </>
  );
}
