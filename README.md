# Mo Movie — دليل الأفلام بالعربي

واجهة استكشاف أفلام عربية (RTL) مبنية على Next.js App Router وبيانات **TMDB** باللغة العربية.

![الصفحة الرئيسية](docs/preview.png)

> **ملاحظة عن الريبو:** الريبو `MoMovie` (بدون شرطة) هو مشروع create-next-app فاضي ومش فيه تطبيق. التطبيق الحقيقي هو الريبو ده.

## اللي بيعمله

- **الصفحة الرئيسية:** هيرو لفيلم مختار + صفوف: الأكثر رواجاً الأسبوع ده، أفلام عربية، سينما مصرية، الأعلى تقييماً، يُعرض حالياً، أنيميشن.
- **صفحة الفيلم:** بوستر وخلفية، الاسم العربي والاسم الأصلي، التقييم، المدة، تاريخ الإصدار، اللغة، الأقسام، القصة، طاقم التمثيل، بطاقة معلومات (المخرج، السيناريو، الميزانية، الإيرادات) وأفلام مشابهة.
- **البحث:** بالعربي أو بالإنجليزي، من الهيدر على أي صفحة.
- **قائمتي:** قائمة أفلام بتتحفظ في `localStorage` على الجهاز، من غير حساب ولا تسجيل.
- **الأقسام:** صفحة عرض لكل صف (`/browse?type=arabic` وغيرها).

## اللي ما بيعملهوش

ما بيشغّلش أفلام ولا مسلسلات، وما فيهوش حسابات ولا اشتراكات ولا دفع. هو دليل استكشاف بس، وكل البيانات من TMDB.

## التشغيل

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

### مفتاح TMDB

المفتاح بيتقرأ من متغير البيئة `TMDB_API_KEY`، وفي fallback محلي في `src/lib/tmdb.js` عشان المشروع يشتغل من غير إعداد.

```bash
# .env.local
TMDB_API_KEY=your_key_here
```

على Vercel: Project → Settings → Environment Variables → `TMDB_API_KEY` (Production + Preview + Development).

## الاستاك

Next.js 14 (App Router) · React 18 · CSS مكتوب بالإيد (من غير UI framework) · خطوط Cairo وTajawal من Google Fonts · TMDB API.

## هيكل المشروع

```
src/
  app/
    layout.js            # html lang="ar" dir="rtl" + الخطوط + الهيدر والفوتر
    page.js              # الرئيسية: هيرو + صفوف
    browse/page.jsx      # عرض قسم كامل في شبكة
    movie/[id]/page.jsx  # صفحة الفيلم
    search/[searchTerm]/page.jsx
    watchlist/page.jsx   # قائمتي
    about/page.jsx
  components/            # Header, Hero, Row, MovieCard, WatchButton, WatchlistView, Footer
  lib/
    tmdb.js              # طلبات TMDB + خرائط الأقسام واللغات + النصوص الاحتياطية
    watchlist.js         # قراءة/كتابة القائمة في localStorage
```

## ملاحظات

- اللغة العربية هي الأساس؛ لو فيلم معين ما لوش وصف عربي على TMDB بتظهر رسالة إن الوصف العربي مش متاح بدل صفحة فاضية، والاسم بيرجع للاسم الأصلي.
- بيانات الأفلام ملك TMDB، والموقع مش تابع لـ TMDB.

تصميم وتطوير: [محمد إبراهيم](https://my-portfolio-gamma-five-35.vercel.app/)
