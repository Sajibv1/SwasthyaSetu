"use client";

import { useState } from "react";
import { Activity, CalendarDays, ShieldCheck, Utensils } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageHeading, Panel } from "@/components/dashboard/widgets";
import { Button } from "@/components/ui/button";
import { ChartCard } from "@/components/ui/chart-card";
import { glucoseMonth, glucoseWeek, pressureMonth, pressureWeek } from "@/data/mock-health-records";
import { useDemoStore } from "@/store/use-demo-store";

const mealSchema = z.object({
  name: z.string().trim().min(2, "Add a meal name"),
  note: z.string().trim().min(2, "Add a short note"),
});

type MealForm = z.infer<typeof mealSchema>;

export function HealthPage() {
  const meals = useDemoStore((state) => state.meals);
  const addMeal = useDemoStore((state) => state.addMeal);
  const [glucoseRange, setGlucoseRange] = useState("This week");
  const [pressureRange, setPressureRange] = useState("This week");
  const form = useForm<MealForm>({ resolver: zodResolver(mealSchema), defaultValues: { name: "", note: "" } });

  function save(values: MealForm) {
    addMeal({ id: `meal-${Date.now()}`, name: values.name, note: values.note, time: "Logged just now · sample" });
    form.reset();
    toast.success("Sample meal note added to this session.");
  }

  return (
    <>
      <PageHeading title="Chronic health tracking" subtitle="Educational charts built from mock measurements." />
      <div className="notice-banner"><ShieldCheck size={13} /><span>These readings are fictional. The notes below are general education, not a personal assessment or diagnosis.</span></div>
      <div className="stat-grid">
        <div className="health-metric"><small>Blood glucose · sample</small><strong>6.0</strong><span>mmol/L · 14 Dec 2026</span></div>
        <div className="health-metric"><small>Blood pressure · sample</small><strong>121/80</strong><span>mmHg · 14 Dec 2026</span></div>
        <div className="health-metric"><small>Weight · sample</small><strong>64.2 kg</strong><span>Logged 08 Dec 2026</span></div>
        <div className="health-metric"><small>Appointments</small><strong>02</strong><span>Next: 18 Dec · sample</span></div>
      </div>
      <div className="content-grid">
        <ChartCard title="Blood glucose history" subtitle="mmol/L · mock series" range={glucoseRange} ranges={["This week", "This month"]} onRange={setGlucoseRange}>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={glucoseRange === "This week" ? glucoseWeek : glucoseMonth} margin={{ top: 12, right: 8, left: -18 }}><CartesianGrid stroke="#f0f3f1" vertical={false} /><XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#98a39c", fontSize: 12 }} /><YAxis domain={[4, 8]} tickLine={false} axisLine={false} tick={{ fill: "#a1aaa5", fontSize: 12 }} /><Tooltip contentStyle={{ border: "1px solid #e8eeea", borderRadius: 8, fontSize: 13 }} /><Area type="monotone" dataKey="glucose" stroke="#0F9D78" strokeWidth={2} fill="#0F9D7822" /></AreaChart></ResponsiveContainer></div>
        </ChartCard>
        <ChartCard title="Blood pressure history" subtitle="mmHg · mock series" range={pressureRange} ranges={["This week", "This month"]} onRange={setPressureRange}>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><LineChart data={pressureRange === "This week" ? pressureWeek : pressureMonth} margin={{ top: 12, right: 8, left: -18 }}><CartesianGrid stroke="#f0f3f1" vertical={false} /><XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#98a39c", fontSize: 12 }} /><YAxis domain={[60, 140]} tickLine={false} axisLine={false} tick={{ fill: "#a1aaa5", fontSize: 12 }} /><Tooltip contentStyle={{ border: "1px solid #e8eeea", borderRadius: 8, fontSize: 13 }} /><Line type="monotone" dataKey="systolic" stroke="#2563EB" strokeWidth={2} dot={false} /><Line type="monotone" dataKey="diastolic" stroke="#0F9D78" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer></div>
        </ChartCard>
      </div>
      <div className="content-grid equal">
        <Panel title="Health record timeline" subtitle="Fictional activity">
          <div className="schedule-list">
            <div className="schedule-item"><span className="schedule-indicator"><Activity size={12} /></span><span className="schedule-copy"><b>Glucose sample logged · 6.0 mmol/L</b><small>14 Dec 2026</small></span></div>
            <div className="schedule-item"><span className="schedule-indicator"><Activity size={12} /></span><span className="schedule-copy"><b>Blood pressure sample · 121/80</b><small>14 Dec 2026</small></span></div>
            <div className="schedule-item"><span className="schedule-indicator amber"><CalendarDays size={12} /></span><span className="schedule-copy"><b>Appointment reminder</b><small>18 Dec · general check-up · sample</small></span></div>
          </div>
          <div className="notice-banner warning">Educational note: tracking a measurement over time can make conversations with a clinician easier. This chart does not say whether a value is healthy for you.</div>
        </Panel>
        <Panel title="Meal log" subtitle="Personal notes">
          <form className="modal-form" onSubmit={form.handleSubmit(save)}>
            <div className="field"><label htmlFor="meal-name">Meal</label><input id="meal-name" {...form.register("name")} placeholder="Example: rice and vegetables" />{form.formState.errors.name ? <small className="form-error">{form.formState.errors.name.message}</small> : null}</div>
            <div className="field"><label htmlFor="meal-note">Note</label><input id="meal-note" {...form.register("note")} placeholder="Example: eaten at home" />{form.formState.errors.note ? <small className="form-error">{form.formState.errors.note.message}</small> : null}</div>
            <Button type="submit" variant="primary"><Utensils size={13} /> Save meal note</Button>
          </form>
          <div className="schedule-list meal-log">
            {meals.map((meal) => <div className="schedule-item" key={meal.id}><span className="schedule-indicator"><Utensils size={12} /></span><span className="schedule-copy"><b>{meal.name}</b><small>{meal.time} · {meal.note}</small></span></div>)}
          </div>
        </Panel>
      </div>
    </>
  );
}
