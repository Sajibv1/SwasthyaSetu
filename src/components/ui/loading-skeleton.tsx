export function LoadingSkeleton() {
  return (
    <div className="page-content" aria-busy="true" aria-live="polite">
      <div className="skeleton-block skeleton-title" />
      <div className="stat-grid">{[0, 1, 2, 3].map((item) => <div className="skeleton-block skeleton-card" key={item} />)}</div>
      <div className="skeleton-block skeleton-panel" />
    </div>
  );
}
