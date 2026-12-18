import Link from 'next/link';
import { notFound } from 'next/navigation';
import WatchButton from '@/components/WatchButton';
import Row from '@/components/Row';
import {
  getMovie,
  backdropUrl,
  posterUrl,
  profileUrl,
  titleOf,
  originalTitleOf,
  overviewOf,
  yearOf,
  ratingOf,
  genresOf,
  runtimeText,
  languageOf,
  statusOf,
  moneyText,
  releaseText,
} from '@/lib/tmdb';

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  try {
    const movie = await getMovie(params.id);
    return {
      title: `${titleOf(movie)} — Mo Movie`,
      description: overviewOf(movie).slice(0, 160),
    };
  } catch (e) {
    return { title: 'فيلم — Mo Movie' };
  }
}

export default async function MoviePage({ params }) {
  let movie;
  try {
    movie = await getMovie(params.id);
  } catch (e) {
    notFound();
  }
  if (!movie || movie.success === false) notFound();

  const title = titleOf(movie);
  const original = originalTitleOf(movie);
  const backdrop = backdropUrl(movie.backdrop_path || movie.poster_path, 'w1280');
  const poster = posterUrl(movie.poster_path, 'w500');
  const genres = genresOf(movie);
  const crew = movie.credits?.crew || [];
  const directors = crew.filter((p) => p.job === 'Director').map((p) => p.name);
  const writers = [...new Set(crew.filter((p) => ['Screenplay', 'Writer', 'Story'].includes(p.job)).map((p) => p.name))];
  const cast = (movie.credits?.cast || []).filter((p) => p.name).slice(0, 14);
  const similar = (movie.similar?.results || []).filter(
    (m) => String(m.id) !== String(movie.id) && m.poster_path
  );

  const facts = [
    ['التقييم', movie.vote_average ? `★ ${ratingOf(movie)} من 10` : null],
    ['عدد التقييمات', movie.vote_count ? movie.vote_count.toLocaleString('en-US') : null],
    ['المدة', runtimeText(movie.runtime)],
    ['تاريخ الإصدار', releaseText(movie)],
    ['اللغة الأصلية', languageOf(movie.original_language)],
    ['الحالة', statusOf(movie)],
    ['المخرج', directors.length ? directors.join('، ') : null],
    ['السيناريو', writers.length ? writers.slice(0, 3).join('، ') : null],
    ['الميزانية', moneyText(movie.budget)],
    ['الإيرادات', moneyText(movie.revenue)],
  ].filter(([, value]) => Boolean(value));

  return (
    <>
      <section className="detail-hero">
        {backdrop ? <div className="detail-bg" style={{ backgroundImage: `url(${backdrop})` }} /> : null}
        <div className="detail-inner">
          <div className="detail-top">
            <div className="detail-poster">
              {poster ? <img src={poster} alt={title} /> : <div className="card-fallback">{title}</div>}
            </div>
            <div className="detail-head">
              <h1 className="detail-title">{title}</h1>
              {original ? <p className="detail-original">{original}</p> : null}
              <div className="detail-meta">
                {movie.vote_average ? <span className="hero-rating">★ {ratingOf(movie)}</span> : null}
                {yearOf(movie) ? <span>{yearOf(movie)}</span> : null}
                {runtimeText(movie.runtime) ? <span>{runtimeText(movie.runtime)}</span> : null}
                {movie.vote_count ? <span>{movie.vote_count.toLocaleString('en-US')} تقييم</span> : null}
              </div>
              {genres.length ? (
                <div className="chips">
                  {genres.map((g) => (
                    <span key={g} className="chip">
                      {g}
                    </span>
                  ))}
                </div>
              ) : null}
              <div className="detail-actions">
                <WatchButton movie={movie} variant="primary" />
                <Link href="/" className="btn btn-ghost">
                  رجوع للرئيسية
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="detail-body">
        <div className="detail-main">
          <div className="block">
            <h2 className="section-title">القصة</h2>
            <p className="story">{overviewOf(movie)}</p>
          </div>

          {cast.length ? (
            <div className="block">
              <h2 className="section-title">طاقم التمثيل</h2>
              <div className="cast-list">
                {cast.map((person) => (
                  <div className="cast-item" key={person.id || person.credit_id}>
                    <div className="cast-photo">
                      {person.profile_path ? (
                        <img src={profileUrl(person.profile_path)} alt={person.name} loading="lazy" />
                      ) : (
                        <span>{person.name.trim().charAt(0)}</span>
                      )}
                    </div>
                    <p className="cast-name">{person.name}</p>
                    {person.character ? <p className="cast-role">{person.character}</p> : null}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <aside className="detail-aside">
          <div className="facts">
            <h3>بطاقة الفيلم</h3>
            <dl style={{ margin: 0 }}>
              {facts.map(([label, value]) => (
                <div className="fact" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      {similar.length ? <Row title="أفلام شبه كده" items={similar.slice(0, 18)} /> : null}
    </>
  );
}
