export const metadata = {
  title: 'عن الموقع — Mo Movie',
  description: 'Mo Movie دليل أفلام بالعربي يعتمد على بيانات TMDB: استكشاف وتقييمات وقصص وطاقم تمثيل، من غير بث ولا حسابات.',
};

export default function About() {
  return (
    <>
      <div className="page-head">
        <h1 className="page-title">عن الموقع</h1>
        <p className="page-sub">إيه اللي بيعمله Mo Movie وإيه اللي ما بيعملهوش</p>
      </div>

      <section className="section" style={{ paddingBottom: 40 }}>
        <p className="story">
          Mo Movie دليل أفلام بالعربي. بتلاقي فيه الأفلام الرايجة، الأعلى تقييماً، وأفلام عربية ومصرية،
          وصفحة لكل فيلم فيها القصة والتقييم ومدة الفيلم والأقسام وطاقم التمثيل. تقدر تدوّر بالعربي أو
          بالإنجليزي، وتجمع الأفلام اللي عاجبتك في قائمة بتتحفظ في المتصفح.
        </p>
        <p className="story" style={{ marginTop: 18 }}>
          البيانات كلها جاية من قاعدة بيانات الأفلام <strong>TMDB</strong> باللغة العربية، ولو فيلم معين
          ما لوش وصف عربي على TMDB بيتكتب في مكانه إن الوصف العربي مش متاح، بدل ما الصفحة تطلع فاضية.
        </p>
        <p className="story" style={{ marginTop: 18 }}>
          الموقع ما بيشغّلش أفلام ولا مسلسلات، وما فيهوش حسابات ولا اشتراكات ولا إعلانات، وما بيبيعش
          تذاكر. هو واجهة استكشاف بس: بتقرا عن الفيلم وتعرف تفاصيله، وبعدها تشوفه من المكان اللي تحبه.
        </p>
        <p className="story" style={{ marginTop: 18 }}>
          القائمة بتاعتك محفوظة في متصفحك على الجهاز اللي بتستخدمه، فلو مسحت بيانات المتصفح أو فتحت الموقع
          من جهاز تاني مش هتلاقيها.
        </p>
        <p className="story" style={{ marginTop: 26 }}>
          تصميم وتطوير: <a href="https://my-portfolio-gamma-five-35.vercel.app/" target="_blank" rel="noreferrer" style={{ color: 'var(--gold)', fontWeight: 700 }}>محمد إبراهيم</a>
        </p>
      </section>
    </>
  );
}
