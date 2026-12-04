export function StatCard({ label, value, change, icon, tint, warning = false }: { label: string; value: string; change: string; icon: React.ReactNode; tint: string; warning?: boolean }) {
  return (
    <article className="stat-card">
      <div className="stat-top"><span className="stat-label">{label}</span><span className={`stat-icon ${tint}`}>{icon}</span></div>
      <strong>{value}</strong>
      <div className="stat-foot"><span className={`stat-change${warning ? " warning" : ""}`}>{change}</span><span>sample data</span></div>
    </article>
  );
}

export function StatGrid({ items }: { items: { label: string; value: string; change: string; icon: React.ReactNode; tint: string; warning?: boolean }[] }) {
  return <div className="stat-grid">{items.map((item) => <StatCard key={item.label} {...item} />)}</div>;
}
