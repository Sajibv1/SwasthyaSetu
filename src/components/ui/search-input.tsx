import { Search } from "lucide-react";

export function SearchInput({ label, value, onChange, placeholder, onFocus, onBlur }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; onFocus?: () => void; onBlur?: () => void }) {
  return (
    <label className="inline-search">
      <Search size={13} aria-hidden="true" />
      <input aria-label={label} placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} onFocus={onFocus} onBlur={onBlur} />
    </label>
  );
}
