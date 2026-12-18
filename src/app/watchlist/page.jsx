import WatchlistView from '@/components/WatchlistView';

export const metadata = {
  title: 'قائمتي — Mo Movie',
  description: 'الأفلام اللي حفظتها في قائمتك على الجهاز ده.',
};

export default function WatchlistPage() {
  return (
    <>
      <div className="page-head">
        <h1 className="page-title">قائمتي</h1>
        <p className="page-sub">
          الأفلام اللي حفظتها على الجهاز ده. القائمة محفوظة في المتصفح، من غير حساب ولا تسجيل.
        </p>
      </div>
      <WatchlistView />
    </>
  );
}
