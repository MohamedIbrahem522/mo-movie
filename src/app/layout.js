import { Cairo, Tajawal } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const cairo = Cairo({ subsets: ['arabic', 'latin'], display: 'swap', variable: '--font-cairo' });
const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['500', '700', '800'],
  display: 'swap',
  variable: '--font-tajawal',
});

export const metadata = {
  title: 'Mo Movie — دليل الأفلام بالعربي',
  description:
    'دليل استكشاف أفلام بالعربي: الأفلام الرايجة، الأعلى تقييماً، سينما عربية ومصرية، بحث بالعربي والإنجليزي وصفحات أفلام بالتفاصيل وطاقم التمثيل. البيانات من TMDB.',
  keywords: ['أفلام', 'دليل أفلام', 'سينما مصرية', 'TMDB', 'Mo Movie'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${tajawal.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
