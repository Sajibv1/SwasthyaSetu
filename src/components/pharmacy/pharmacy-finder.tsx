"use client";

import { useMemo, useState } from "react";
import { Clock3, MapPin, Phone, Star, Store } from "lucide-react";
import { toast } from "sonner";
import { PageHeading, Panel } from "@/components/dashboard/widgets";
import { Button } from "@/components/ui/button";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { FilterChips } from "@/components/ui/filter-dropdown";
import { Modal } from "@/components/ui/modal";
import { SearchInput } from "@/components/ui/search-input";
import { StatusBadge } from "@/components/ui/status-badge";
import { catalog } from "@/data/mock-medicines";
import { locations, pharmacies } from "@/data/mock-pharmacies";
import { currency } from "@/lib/utils";
import { useDemoStore } from "@/store/use-demo-store";
import type { Pharmacy, StockLevel } from "@/types/domain";

const tone: Record<StockLevel, "success" | "pending" | "danger"> = {
  "In stock": "success",
  Limited: "pending",
  "Out of stock": "danger",
};

export function PharmacyFinder() {
  const addOrder = useDemoStore((state) => state.addOrder);
  const [query, setQuery] = useState("Metformin");
  const [showMedicineOptions, setShowMedicineOptions] = useState(false);
  const [filterMedicineOptions, setFilterMedicineOptions] = useState(false);
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All areas");
  const [availability, setAvailability] = useState("All");
  const [opening, setOpening] = useState("All pharmacies");
  const [sortBy, setSortBy] = useState("Recommended");
  const [selected, setSelected] = useState<string[]>([]);
  const [detail, setDetail] = useState<Pharmacy | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [receipt, setReceipt] = useState<string | null>(null);

  const match = useMemo(() => {
    const text = query.trim().toLowerCase();
    return catalog.find((item) => item.brand.toLowerCase().includes(text) || item.generic.toLowerCase().includes(text) || item.id === text);
  }, [query]);

  const categories = ["All", ...Array.from(new Set(catalog.map((item) => item.category)))];
  const medicineOptions = useMemo(() => {
    if (!filterMedicineOptions || !query.trim()) return catalog;
    const text = query.trim().toLowerCase();
    return catalog.filter((item) => `${item.brand} ${item.generic} ${item.strength}`.toLowerCase().includes(text));
  }, [filterMedicineOptions, query]);

  const rows = pharmacies.filter((pharmacy) => {
    const inArea = location === "All areas" || pharmacy.area === location;
    const listing = match ? pharmacy.stock.find((item) => item.medicineId === match.id) : undefined;
    const categoryOk = !match || category === "All" || match.category === category;
    const stockOk = availability === "All" || !match || listing?.stock === availability;
    const textOk = !query.trim() || Boolean(match) || pharmacy.name.toLowerCase().includes(query.toLowerCase());
    const openingOk = opening === "All pharmacies" || pharmacy.open;
    return inArea && categoryOk && stockOk && textOk && openingOk;
  }).sort((a, b) => sortBy === "Closest" ? parseFloat(a.distance) - parseFloat(b.distance) : 0);

  function toggle(id: string) {
    setSelected((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 3) {
        toast.info("Compare up to three sample pharmacies.");
        return current;
      }
      return [...current, id];
    });
  }

  function placeOrder() {
    if (!detail || !match) return;
    const listing = detail.stock.find((item) => item.medicineId === match.id);
    const id = `ORD-${2400 + Math.floor(Math.random() * 400)}`;
    addOrder({ id, customer: "Samira Rahman · sample", items: `${match.brand} ${match.strength}`, total: currency(listing?.price ?? 0), status: "New", pharmacyId: detail.id });
    setConfirming(false);
    setReceipt(id);
    toast.success("Sample order request saved in this session.");
  }

  const compared = pharmacies.filter((item) => selected.includes(item.id));

  return (
    <>
      <PageHeading title="Find a pharmacy" subtitle="Search sample listings by medicine, area, and availability." />
      <Panel title="Find a medicine" subtitle="Try Glycomet, Metformin, Napa, or Folic acid">
        <div className="finder-tools">
          <div className="field finder-medicine-field"><span>Medicine</span>
            <div className="medicine-search-control">
              <SearchInput
                label="Search medicine by brand or generic name"
                value={query}
                onChange={(value) => { setQuery(value); setFilterMedicineOptions(true); setShowMedicineOptions(true); }}
                onFocus={() => { setFilterMedicineOptions(false); setShowMedicineOptions(true); }}
                onBlur={() => window.setTimeout(() => setShowMedicineOptions(false), 150)}
                placeholder="Brand or generic name"
              />
              {showMedicineOptions && <div className="medicine-suggestions" role="list" aria-label="Medicine options">
                {medicineOptions.length ? medicineOptions.map((item) => (
                  <button
                    className="medicine-suggestion"
                    key={item.id}
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => { setQuery(item.generic); setFilterMedicineOptions(true); setShowMedicineOptions(false); }}
                  >
                    <span><b>{item.generic}</b><small>{item.brand} · {item.strength}</small></span><small>{item.category}</small>
                  </button>
                )) : <p className="medicine-suggestions-empty">No medicines match your search.</p>}
              </div>}
            </div>
          </div>
          <label className="field compact-field"><span>Location</span>
            <select aria-label="Location" value={location} onChange={(event) => setLocation(event.target.value)}>{locations.map((item) => <option key={item}>{item}</option>)}</select>
          </label>
        </div>
        <FilterChips options={categories} value={category} onChange={setCategory} />
        <FilterChips options={["All", "In stock", "Limited", "Out of stock"]} value={availability} onChange={setAvailability} />
        <FilterChips options={["All pharmacies", "Open now"]} value={opening} onChange={setOpening} />
        <FilterChips options={["Recommended", "Closest"]} value={sortBy} onChange={setSortBy} />
        {match ? <p className="match-line">Showing sample results for <b>{match.brand}</b> · {match.generic} {match.strength}</p> : <p className="match-line">No catalog match. Pharmacy names can still be searched.</p>}
        <div className="pharmacy-grid">
          {rows.map((pharmacy) => {
            const listing = match ? pharmacy.stock.find((item) => item.medicineId === match.id) : undefined;
            return (
              <article className="pharmacy-card" key={pharmacy.id}>
                <div className="pharmacy-title">
                  <span className={`pharmacy-logo ${pharmacy.tint}`}><Store size={16} /></span>
                  <span><h3>{pharmacy.name}</h3><p>{pharmacy.address}</p></span>
                  <StatusBadge tone={pharmacy.open ? "success" : "pending"}>{pharmacy.open ? "Open · sample" : "Closed · sample"}</StatusBadge>
                </div>
                <div className="pharmacy-meta"><span><MapPin size={11} /> {pharmacy.distance}</span><span><Star size={11} /> {pharmacy.rating} sample rating</span><span><Clock3 size={11} /> {pharmacy.hours}</span></div>
                <div className="inventory-availability">
                  <span>{listing ? <><StatusBadge tone={tone[listing.stock]}>{listing.stock}</StatusBadge> <b>{currency(listing.price)}</b></> : "Medicine not in the current catalog"}</span>
                  <div className="table-actions">
                    <button type="button" className={`filter-chip${selected.includes(pharmacy.id) ? " selected" : ""}`} onClick={() => toggle(pharmacy.id)}>{selected.includes(pharmacy.id) ? "Selected" : "Compare"}</button>
                    <Button type="button" onClick={() => { setDetail(pharmacy); setReceipt(null); }}>Details</Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {!rows.length ? <EmptyState title="No sample pharmacies match" description="Try another area, category, or medicine name." /> : null}
      </Panel>
      {compared.length > 0 && match ? (
        <Panel title="Pharmacy comparison" subtitle="Sample price and availability for the selected medicine" action={<Button type="button" onClick={() => setSelected([])}>Clear</Button>}>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Sample field</th>{compared.map((item) => <th key={item.id}>{item.name}</th>)}</tr></thead>
              <tbody>
                <tr><td>Price</td>{compared.map((item) => { const listing = item.stock.find((stock) => stock.medicineId === match.id); return <td key={item.id}>{listing ? currency(listing.price) : "—"}</td>; })}</tr>
                <tr><td>Availability</td>{compared.map((item) => { const listing = item.stock.find((stock) => stock.medicineId === match.id); return <td key={item.id}>{listing?.stock ?? "Not listed"}</td>; })}</tr>
                <tr><td>Distance</td>{compared.map((item) => <td key={item.id}>{item.distance}</td>)}</tr>
                <tr><td>Opening status</td>{compared.map((item) => <td key={item.id}>{item.open ? "Open · sample" : "Closed · sample"}</td>)}</tr>
              </tbody>
            </table>
          </div>
        </Panel>
      ) : null}
      {detail ? (
        <Modal title={detail.name} description="Fictional pharmacy profile · sample stock only" onClose={() => setDetail(null)}>
          <div className="pharmacy-modal-info">
            <div className="pharmacy-meta"><span><MapPin size={12} /> {detail.address}</span><span><Clock3 size={12} /> {detail.hours}</span><span><Phone size={12} /> {detail.phone}</span></div>
            {match ? <div className="notice-banner">Request <b>{match.brand}</b> ({match.generic}) from this listing.</div> : <div className="notice-banner warning">Search a catalog medicine before sending a sample request.</div>}
            {receipt ? <div className="notice-banner"><b>Request {receipt} saved.</b> It now appears in sample pharmacy orders.</div> : null}
          </div>
          <div className="modal-actions">
            <Button type="button" onClick={() => setDetail(null)}>Close</Button>
            <Button type="button" variant="primary" disabled={!match || Boolean(receipt)} onClick={() => setConfirming(true)}>Request order</Button>
          </div>
        </Modal>
      ) : null}
      {confirming && detail ? <ConfirmationDialog title="Send sample request?" description={`${detail.name} will show this as a sample order.`} confirmLabel="Confirm request" onClose={() => setConfirming(false)} onConfirm={placeOrder} /> : null}
    </>
  );
}
