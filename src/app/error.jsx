'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="empty" style={{ marginTop: 80 }}>
      <h2>حصلت مشكلة في تحميل البيانات</h2>
      <p>
        غالباً الاتصال بـ TMDB اتقطع لحظة التحميل. جرّب تاني، ولو المشكلة فضلت افتح الصفحة الرئيسية.
      </p>
      <button type="button" className="btn btn-primary" onClick={() => reset()}>
        جرّب تاني
      </button>
    </div>
  );
}
