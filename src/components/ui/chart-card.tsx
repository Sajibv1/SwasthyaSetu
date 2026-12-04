import { FilterDropdown } from "@/components/ui/filter-dropdown";

export function ChartCard({ title, subtitle, range, ranges, onRange, children }: { title: string; subtitle: string; range?: string; ranges?: string[]; onRange?: (value: string) => void; children: React.ReactNode }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div><h2>{title}</h2><p>{subtitle}</p></div>
        {range && ranges && onRange ? <FilterDropdown label={`${title} range`} value={range} options={ranges} onChange={onRange} /> : null}
      </div>
      {children}
    </section>
  );
}
