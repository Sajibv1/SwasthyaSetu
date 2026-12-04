"use client";

import { useState } from "react";
import { AlertCircle, ArrowRight, ArrowUpRight, CheckCircle2, Clock3, FileText, Package, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { z } from "zod";
import Link from "next/link";
import { PageHeading, Panel } from "@/components/dashboard/widgets";
import { Button } from "@/components/ui/button";
import { ChartCard } from "@/components/ui/chart-card";
import { DataTable } from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/empty-state";
import { FilterChips } from "@/components/ui/filter-dropdown";
import { Modal } from "@/components/ui/modal";
import { SearchInput } from "@/components/ui/search-input";
import { StatGrid } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { previousSalesData, salesData } from "@/data/mock-health-records";
import { currency } from "@/lib/utils";
import { useDemoStore } from "@/store/use-demo-store";
import type { InventoryItem } from "@/types/domain";

const inventorySchema = z.object({
  name: z.string().trim().min(2, "Enter a medicine name"),
  generic: z.string().trim().min(2, "Enter a generic name"),
  category: z.string().trim().min(2, "Enter a category"),
  stock: z.coerce.number().int().min(0, "Stock cannot be negative"),
  reorder: z.coerce.number().int().min(0),
  price: z.coerce.number().min(0, "Enter a price"),
  expiry: z.string().trim().min(3, "Enter an expiry label"),
});

type InventoryFormInput = z.input<typeof inventorySchema>;
type InventoryForm = z.output<typeof inventorySchema>;

function SalesChart() {
  const [range, setRange] = useState("This week");
  return (
    <ChartCard title="Sales overview" subtitle={`Fictional daily sales · BDT · ${range.toLowerCase()}`} range={range} ranges={["This week", "Last week"]} onRange={setRange}>
      <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={range === "This week" ? salesData : previousSalesData} margin={{ top: 12, right: 8, left: -12 }}><CartesianGrid stroke="#f0f3f1" vertical={false} /><XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#98a39c", fontSize: 12 }} /><YAxis tickLine={false} axisLine={false} tick={{ fill: "#a1aaa5", fontSize: 12 }} /><Tooltip contentStyle={{ border: "1px solid #e8eeea", borderRadius: 8, fontSize: 13 }} /><Area type="monotone" dataKey="sales" stroke="#0F9D78" strokeWidth={2} fill="#0F9D7822" /></AreaChart></ResponsiveContainer></div>
    </ChartCard>
  );
}

function OrderTable({ limit }: { limit?: number }) {
  const orders = useDemoStore((state) => state.orders);
  const advanceOrder = useDemoStore((state) => state.advanceOrder);
  return (
    <DataTable columns={["Order", "Customer", "Items", "Total", "Status", ""]}>
      {orders.slice(0, limit).map((order) => (
        <tr key={order.id}>
          <td><span className="table-primary">{order.id}</span></td>
          <td>{order.customer}</td>
          <td>{order.items}</td>
          <td>{order.total}</td>
          <td><StatusBadge tone={order.status === "New" ? "pending" : order.status === "Completed" ? "neutral" : "success"}>{order.status}</StatusBadge></td>
          <td><button type="button" className="table-action-link" onClick={() => { advanceOrder(order.id); toast.success(order.status === "Completed" ? "Order already complete." : "Demo order status updated."); }}>{order.status === "Completed" ? "Done" : "Advance"}</button></td>
        </tr>
      ))}
    </DataTable>
  );
}

export function PharmacyDashboard() {
  const inventory = useDemoStore((state) => state.inventory);
  const low = inventory.filter((item) => item.stock <= item.reorder);
  return (
    <>
      <PageHeading title="Green Cross Pharmacy" subtitle="Today’s sample orders, stock, and sales." action={<Button asChild variant="primary"><Link href="/pharmacy/inventory"><Plus size={13} /> Manage inventory</Link></Button>} />
      <StatGrid items={[
        { label: "Today’s orders", value: "24", change: "+12%", icon: <ShoppingBag size={15} />, tint: "mint-icon" },
        { label: "Inventory items", value: String(inventory.length + 120), change: "Includes sample catalog", icon: <Package size={15} />, tint: "blue-icon" },
        { label: "Low-stock items", value: String(low.length).padStart(2, "0"), change: "Review sample list", icon: <AlertCircle size={15} />, tint: "peach-icon", warning: true },
        { label: "Expiring stock", value: String(inventory.filter((item) => item.expiresSoon).length).padStart(2, "0"), change: "Next 90 days · sample", icon: <Clock3 size={15} />, tint: "purple-icon" },
      ]} />
      <div className="content-grid">
        <SalesChart />
        <Panel title="Low-stock review" subtitle="Sample reorder thresholds" action={<Link className="panel-link" href="/pharmacy/inventory">Inventory <ArrowRight size={12} /></Link>}>
          <div className="schedule-list">{low.map((item) => <div className="schedule-item" key={item.id}><span className="schedule-indicator amber"><Package size={12} /></span><span className="schedule-copy"><b>{item.name}</b><small>{item.stock} in stock · reorder at {item.reorder}</small></span><StatusBadge tone="pending">Low</StatusBadge></div>)}</div>
        </Panel>
      </div>
      <Panel title="Recent orders" subtitle="Fictional requests, including ones placed in the patient demo" action={<Link className="panel-link" href="/pharmacy/orders">All orders <ArrowRight size={12} /></Link>}><OrderTable limit={4} /></Panel>
      <div className="notice-banner warning"><Sparkles size={14} /><span><b>Demonstration insight.</b> Amoxicillin stock may require replenishment based on sample demand trends. This is not an actual prediction.</span></div>
    </>
  );
}

export function InventoryPage() {
  const inventory = useDemoStore((state) => state.inventory);
  const addInventory = useDemoStore((state) => state.addInventory);
  const updateInventory = useDemoStore((state) => state.updateInventory);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<InventoryItem | null>(null);
  const categories = ["All", "Low stock", "Expiring", ...Array.from(new Set(inventory.map((item) => item.category)))];
  const form = useForm<InventoryFormInput, unknown, InventoryForm>({ resolver: zodResolver(inventorySchema), defaultValues: { name: "", generic: "", category: "Other", stock: 24, reorder: 20, price: 5, expiry: "Dec 2027" } });
  const editForm = useForm<InventoryFormInput, unknown, InventoryForm>({ resolver: zodResolver(inventorySchema) });

  const filtered = inventory.filter((item) => {
    const text = `${item.name} ${item.generic} ${item.category}`.toLowerCase().includes(query.toLowerCase());
    const group = filter === "All" || (filter === "Low stock" && item.stock <= item.reorder) || (filter === "Expiring" && item.expiresSoon) || item.category === filter;
    return text && group;
  });

  function openEdit(item: InventoryItem) {
    setEditing(item);
    editForm.reset({ name: item.name, generic: item.generic, category: item.category, stock: item.stock, reorder: item.reorder, price: item.price, expiry: item.expiry });
  }

  return (
    <>
      <PageHeading title="Inventory" subtitle="Add, edit, and adjust fictional stock." action={<Button type="button" variant="primary" onClick={() => setAdding(true)}><Plus size={13} /> Add medicine</Button>} />
      <StatGrid items={[
        { label: "Visible items", value: String(inventory.length).padStart(2, "0"), change: "This session", icon: <Package size={15} />, tint: "mint-icon" },
        { label: "Low stock", value: String(inventory.filter((item) => item.stock <= item.reorder).length).padStart(2, "0"), change: "Below reorder", icon: <AlertCircle size={15} />, tint: "peach-icon", warning: true },
        { label: "Expiring soon", value: String(inventory.filter((item) => item.expiresSoon).length).padStart(2, "0"), change: "Sample window", icon: <Clock3 size={15} />, tint: "blue-icon" },
        { label: "Sample sales", value: "৳ 18.4k", change: "+8.4%", icon: <ArrowUpRight size={15} />, tint: "purple-icon" },
      ]} />
      <Panel title="Medicine stock" subtitle="Search and filter the demo catalog">
        <div className="finder-tools"><SearchInput label="Search inventory" value={query} onChange={setQuery} placeholder="Search brand or generic" /></div>
        <FilterChips options={categories} value={filter} onChange={setFilter} />
        <DataTable columns={["Medicine", "Category", "Stock", "Price", "Expiry", "Status", ""]}>
          {filtered.map((item) => (
            <tr key={item.id}>
              <td><span className="table-primary">{item.name}</span><span className="table-secondary">{item.generic}</span></td>
              <td>{item.category}</td>
              <td>
                <div className="stock-adjust">
                  <button type="button" aria-label={`Decrease ${item.name}`} onClick={() => updateInventory(item.id, { stock: Math.max(0, item.stock - 1) })}>-</button>
                  <span>{item.stock}</span>
                  <button type="button" aria-label={`Increase ${item.name}`} onClick={() => updateInventory(item.id, { stock: item.stock + 1 })}>+</button>
                </div>
              </td>
              <td>{currency(item.price)}</td>
              <td>{item.expiry}{item.expiresSoon ? " · soon" : ""}</td>
              <td><StatusBadge tone={item.expiresSoon ? "danger" : item.stock <= item.reorder ? "pending" : "success"}>{item.expiresSoon ? "Expiring" : item.stock <= item.reorder ? "Low stock" : "In stock"}</StatusBadge></td>
              <td><button type="button" className="table-action-link" onClick={() => openEdit(item)}>Edit</button></td>
            </tr>
          ))}
        </DataTable>
        {!filtered.length ? <EmptyState title="No medicines found" description="Try another search or category." /> : null}
      </Panel>
      {adding ? (
        <Modal title="Add medicine" description="Creates a fictional inventory row for this session." onClose={() => setAdding(false)}>
          <form className="modal-form" onSubmit={form.handleSubmit((values) => {
            addInventory({ id: `new-${Date.now()}`, ...values, expiresSoon: values.expiry.includes("2027") && values.expiry.startsWith("Feb") });
            setAdding(false);
            form.reset();
            toast.success("Demo medicine added.");
          })}>
            <Field id="add-name" label="Medicine name" error={form.formState.errors.name?.message} register={form.register("name")} />
            <Field id="add-generic" label="Generic name" error={form.formState.errors.generic?.message} register={form.register("generic")} />
            <Field id="add-category" label="Category" error={form.formState.errors.category?.message} register={form.register("category")} />
            <Field id="add-stock" label="Stock quantity" type="number" error={form.formState.errors.stock?.message} register={form.register("stock")} />
            <Field id="add-price" label="Price (BDT)" type="number" error={form.formState.errors.price?.message} register={form.register("price")} />
            <Field id="add-expiry" label="Expiry label" error={form.formState.errors.expiry?.message} register={form.register("expiry")} />
            <div className="modal-actions"><Button type="button" onClick={() => setAdding(false)}>Cancel</Button><Button type="submit" variant="primary">Add to inventory</Button></div>
          </form>
        </Modal>
      ) : null}
      {editing ? (
        <Modal title={`Edit ${editing.name}`} description="Update this demo inventory row." onClose={() => setEditing(null)}>
          <form className="modal-form" onSubmit={editForm.handleSubmit((values) => {
            updateInventory(editing.id, values);
            setEditing(null);
            toast.success("Demo inventory updated.");
          })}>
            <Field id="edit-name" label="Medicine name" error={editForm.formState.errors.name?.message} register={editForm.register("name")} />
            <Field id="edit-stock" label="Stock quantity" type="number" error={editForm.formState.errors.stock?.message} register={editForm.register("stock")} />
            <Field id="edit-reorder" label="Reorder level" type="number" error={editForm.formState.errors.reorder?.message} register={editForm.register("reorder")} />
            <Field id="edit-expiry" label="Expiry label" error={editForm.formState.errors.expiry?.message} register={editForm.register("expiry")} />
            <div className="modal-actions"><Button type="button" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit" variant="primary">Save changes</Button></div>
          </form>
        </Modal>
      ) : null}
    </>
  );
}

function Field({ id, label, register, error, type = "text" }: { id: string; label: string; register: object; error?: string; type?: string }) {
  return <div className="field"><label htmlFor={id}>{label}</label><input id={id} type={type} {...register} />{error ? <small className="form-error">{error}</small> : null}</div>;
}

export function OrdersPage() {
  const orders = useDemoStore((state) => state.orders);
  return (
    <>
      <PageHeading title="Orders" subtitle="Advance a request from new to completed. Names are fictional." />
      <StatGrid items={[
        { label: "New", value: String(orders.filter((item) => item.status === "New").length).padStart(2, "0"), change: "Inbox", icon: <ShoppingBag size={15} />, tint: "peach-icon" },
        { label: "Preparing", value: String(orders.filter((item) => item.status === "Preparing").length).padStart(2, "0"), change: "In progress", icon: <Package size={15} />, tint: "blue-icon" },
        { label: "Ready", value: String(orders.filter((item) => item.status === "Ready").length).padStart(2, "0"), change: "Pickup sample", icon: <CheckCircle2 size={15} />, tint: "mint-icon" },
        { label: "Completed", value: String(orders.filter((item) => item.status === "Completed").length).padStart(2, "0"), change: "This session", icon: <FileText size={15} />, tint: "purple-icon" },
      ]} />
      <Panel title="Order requests" subtitle="Status changes stay in this browser session"><OrderTable /></Panel>
    </>
  );
}

export function AnalyticsPage() {
  return (
    <>
      <PageHeading title="Demand analytics" subtitle="Charts on this page use mock numbers." />
      <div className="notice-banner warning"><Sparkles size={13} /><span>Demonstration analytics only. They do not describe real sales or future demand.</span></div>
      <div className="content-grid">
        <SalesChart />
        <ChartCard title="Sample order volume" subtitle="Fictional orders per day">
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={salesData} margin={{ top: 12, right: 8, left: -12 }}><CartesianGrid stroke="#f0f3f1" vertical={false} /><XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#98a39c", fontSize: 12 }} /><YAxis tickLine={false} axisLine={false} tick={{ fill: "#a1aaa5", fontSize: 12 }} /><Tooltip /><Bar dataKey="orders" fill="#2563EB" radius={[4, 4, 0, 0]} maxBarSize={26} /></BarChart></ResponsiveContainer></div>
        </ChartCard>
      </div>
      <Panel title="Illustrative inventory insight" subtitle="Clearly labeled demonstration card">
        <div className="notice-banner warning"><Sparkles size={14} /><span>Amoxicillin stock may require replenishment based on sample demand trends. This sentence is a scripted demo insight, not a forecast from a model.</span></div>
        <div className="demand-list">{[["Pain relief", "78%"], ["Diabetes care", "62%"], ["Maternal care", "48%"], ["Allergy care", "41%"]].map(([name, value]) => <div className="demand-row" key={name}><span><b>{name}</b><small>Sample interest</small></span><div className="demand-bar"><i style={{ width: value }} /></div><strong>{value}</strong></div>)}</div>
      </Panel>
    </>
  );
}
