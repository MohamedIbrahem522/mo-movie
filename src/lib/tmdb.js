const API_KEY = process.env.TMDB_API_KEY || 'c94236690ec6de515882161b84660a49';
const BASE = 'https://api.themoviedb.org/3';

async function tmdb(path, params = {}) {
  const qs = new URLSearchParams({ api_key: API_KEY, language: 'ar-SA', ...params });
  const res = await fetch(`${BASE}${path}?${qs.toString()}`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`TMDB request failed (${res.status}) for ${path}`);
  return res.json();
}

const list = (data) => (data && data.results ? data.results : []);

export const getTrending = () => tmdb('/trending/movie/week', { page: '1' }).then(list);
export const getTopRated = () => tmdb('/movie/top_rated', { page: '1' }).then(list);
export const getNowPlaying = () => tmdb('/movie/now_playing', { page: '1' }).then(list);
export const getArabicMovies = () =>
  tmdb('/discover/movie', { with_original_language: 'ar', sort_by: 'popularity.desc', page: '1' }).then(list);
export const getEgyptianMovies = () =>
  tmdb('/discover/movie', { with_origin_country: 'EG', sort_by: 'popularity.desc', page: '1' }).then(list);
export const getAnimation = () =>
  tmdb('/discover/movie', { with_genres: '16', sort_by: 'popularity.desc', page: '1' }).then(list);
export const searchMovies = (term) =>
  tmdb('/search/movie', { query: term, include_adult: 'false', page: '1' }).then(list);
export const getMovie = (id) =>
  tmdb(`/movie/${id}`, { append_to_response: 'credits,similar' });

export const posterUrl = (path, size = 'w342') => (path ? `https://image.tmdb.org/t/p/${size}${path}` : null);
export const backdropUrl = (path, size = 'w1280') => (path ? `https://image.tmdb.org/t/p/${size}${path}` : null);
export const profileUrl = (path, size = 'w185') => (path ? `https://image.tmdb.org/t/p/${size}${path}` : null);

export const titleOf = (m) =>
  m.title || m.name || m.original_title || m.original_name || 'بدون عنوان';

export const originalTitleOf = (m) => {
  const t = m.original_title || m.original_name;
  return t && t !== titleOf(m) ? t : null;
};

export const NO_OVERVIEW = 'الوصف العربي للفيلم ده لسه مش متاح على TMDB.';
export const overviewOf = (m) => (m.overview || '').trim() || NO_OVERVIEW;

export const yearOf = (m) => {
  const d = m.release_date || m.first_air_date || '';
  return d ? d.slice(0, 4) : '';
};

export const ratingOf = (m) => (m.vote_average ? m.vote_average.toFixed(1) : '—');

const GENRES = {
  28: 'أكشن', 12: 'مغامرة', 16: 'أنيميشن', 35: 'كوميديا', 80: 'جريمة', 99: 'وثائقي',
  18: 'دراما', 10751: 'عائلي', 14: 'فانتازيا', 36: 'تاريخ', 27: 'رعب', 10402: 'موسيقى',
  9648: 'غموض', 10749: 'رومانسي', 878: 'خيال علمي', 10770: 'فيلم تلفزيوني', 53: 'إثارة',
  10752: 'حرب', 37: 'غربي',
};

export const genresOf = (m) => {
  if (Array.isArray(m.genres) && m.genres.length) return m.genres.map((g) => g.name);
  return (m.genre_ids || []).map((id) => GENRES[id]).filter(Boolean);
};

export const runtimeText = (min) => {
  if (!min) return null;
  const h = Math.floor(min / 60);
  const mm = min % 60;
  if (h && mm) return `${h} ساعة و${mm} دقيقة`;
  if (h) return `${h} ساعة`;
  return `${mm} دقيقة`;
};

const LANGUAGES = {
  ar: 'العربية', en: 'الإنجليزية', fr: 'الفرنسية', es: 'الإسبانية', it: 'الإيطالية',
  de: 'الألمانية', tr: 'التركية', hi: 'الهندية', ja: 'اليابانية', ko: 'الكورية',
  zh: 'الصينية', ru: 'الروسية', fa: 'الفارسية', pt: 'البرتغالية', sv: 'السويدية',
  da: 'الدنماركية', nl: 'الهولندية', pl: 'البولندية', th: 'التايلاندية', id: 'الإندونيسية',
  he: 'العبرية', el: 'اليونانية', cs: 'التشيكية', no: 'النرويجية', fi: 'الفنلندية',
};

export const languageOf = (code) => (code ? LANGUAGES[code] || code.toUpperCase() : null);

const STATUS = {
  Released: 'تم إصداره',
  'In Production': 'قيد الإنتاج',
  PostProduction: 'مرحلة ما بعد الإنتاج',
  Planned: 'مخطط له',
  Rumored: 'غير مؤكد',
  Canceled: 'ملغي',
};

export const statusOf = (movie) => (movie.status ? STATUS[movie.status] || movie.status : null);

export const moneyText = (value) => {
  if (!value) return null;
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)} مليون دولار`;
  return `${value.toLocaleString('en-US')} دولار`;
};

export const releaseText = (movie) => {
  const d = movie.release_date || movie.first_air_date;
  if (!d) return null;
  const [y, m, day] = d.split('-');
  const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const mi = parseInt(m, 10) - 1;
  if (!months[mi] || !day) return d;
  return `${parseInt(day, 10)} ${months[mi]} ${y}`;
};
