export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div style={{ height: 'min(60vh, 480px)', background: 'linear-gradient(150deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))' }} />
      {[0, 1, 2].map((row) => (
        <div className="skeleton-row" key={row}>
          <div className="skeleton-line" />
          <div className="skeleton-cards">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <div className="skeleton-card" key={i} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
