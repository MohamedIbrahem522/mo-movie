import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="empty" style={{ marginTop: 80 }}>
      <h2>الصفحة دي مش موجودة</h2>
      <p>يمكن الرابط قديم أو الفيلم اللي بتدور عليه اتشال من TMDB.</p>
      <Link href="/" className="btn btn-primary">
        رجوع للرئيسية
      </Link>
    </div>
  );
}
