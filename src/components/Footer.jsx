import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-note">
            <strong>Mo Movie</strong> دليل استكشاف أفلام بالعربي: بتروّج وتقييمات وقصص الأفلام وطاقم التمثيل،
            والبيانات كلها جاية من قاعدة بيانات <strong>TMDB</strong>. الموقع ما بيشغّلش أفلام ولا فيه حسابات
            ولا اشتراكات، وما بيدّعيش إنه منصة بث.
          </p>
          <p className="footer-credit" style={{ marginTop: 12 }}>
            تصميم وتطوير: <a href="https://my-portfolio-gamma-five-35.vercel.app/" target="_blank" rel="noreferrer">محمد إبراهيم</a>
          </p>
        </div>
        <div className="footer-links">
          <Link href="/">الرئيسية</Link>
          <Link href="/browse?type=arabic">أفلام عربية</Link>
          <Link href="/browse?type=egyptian">سينما مصرية</Link>
          <Link href="/browse?type=top-rated">الأعلى تقييماً</Link>
          <Link href="/watchlist">قائمتي</Link>
          <Link href="/about">عن الموقع</Link>
        </div>
      </div>
    </footer>
  );
}
