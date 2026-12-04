"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { AlertCircle, BadgeCheck, Check, FileImage, FileText, Pill, ShieldCheck, Sparkles, Upload } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { PageHeading, Panel } from "@/components/dashboard/widgets";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { prescriptionHistory } from "@/data/mock-prescriptions";
import { sampleExtraction } from "@/data/mock-medicines";
import { useDemoStore } from "@/store/use-demo-store";
import type { ExtractedField, ExtractedMedicine, PatientMedicine } from "@/types/domain";

const fields: ExtractedField[] = ["name", "strength", "dosage", "frequency", "duration", "instructions"];
const labels: Record<ExtractedField, string> = {
  name: "Medicine name",
  strength: "Strength",
  dosage: "Dosage",
  frequency: "Frequency",
  duration: "Duration",
  instructions: "Instructions",
};

const medicineSchema = z.object({
  name: z.string().trim().min(2, "Enter a medicine name"),
  strength: z.string().trim().min(1, "Enter a strength"),
  dosage: z.string().trim().min(1, "Enter a dosage"),
  frequency: z.string().trim().min(1, "Enter a frequency"),
  duration: z.string().trim().min(1, "Enter a duration"),
  instructions: z.string().trim().min(2, "Enter instructions"),
});

type ScanState = "empty" | "processing" | "ready";

export function PrescriptionStudio() {
  const addMedicines = useDemoStore((state) => state.addMedicines);
  const [status, setStatus] = useState<ScanState>("empty");
  const [step, setStep] = useState(0);
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [dragging, setDragging] = useState(false);
  const [medicines, setMedicines] = useState<ExtractedMedicine[]>(sampleExtraction);
  const [confirmed, setConfirmed] = useState(false);
  const [historyOpen, setHistoryOpen] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const steps = ["Preparing the preview", "Highlighting medicine lines", "Showing sample fields for review"];

  function begin(file?: File) {
    setConfirmed(false);
    if (file) {
      if (!file.type.startsWith("image/") && file.type !== "application/pdf") {
        toast.error("Choose an image or PDF to preview.");
        return;
      }
      setFileName(file.name);
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => setImage(typeof reader.result === "string" ? reader.result : null);
        reader.readAsDataURL(file);
      } else setImage(null);
    } else {
      setFileName("Sample prescription · demonstration");
      setImage(null);
    }
    setStatus("processing");
    setStep(0);
    window.setTimeout(() => setStep(1), 500);
    window.setTimeout(() => setStep(2), 1000);
    window.setTimeout(() => {
      setMedicines(sampleExtraction);
      setStatus("ready");
    }, 1600);
  }

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) begin(file);
    event.target.value = "";
  }

  function update(id: string, field: ExtractedField, value: string) {
    setMedicines((current) => current.map((item) => item.id === id ? { ...item, [field]: value } : item));
    setConfirmed(false);
  }

  function confirm() {
    const parsed = z.array(medicineSchema).safeParse(medicines);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Check the medicine fields.");
      return;
    }
    const next: PatientMedicine[] = medicines.map((item) => ({
      id: `confirmed-${item.id}`,
      name: item.name,
      strength: item.strength,
      dosage: item.dosage,
      frequency: item.frequency,
      duration: item.duration,
      instructions: item.instructions,
      remaining: item.duration,
      withFood: item.instructions.toLowerCase().includes("after"),
    }));
    addMedicines(next);
    setConfirmed(true);
    toast.success("Demo medicines confirmed for this session.");
  }

  function openHistory(id: string) {
    const record = prescriptionHistory.find((item) => item.id === id);
    if (!record) return;
    setHistoryOpen(id);
    setMedicines(record.medicines);
    setFileName(record.title);
    setImage(null);
    setStatus("ready");
    setConfirmed(false);
  }

  return (
    <>
      <PageHeading title="Prescription intelligence" subtitle="A simulated review flow. Nothing here reads or interprets a real prescription." action={<Button type="button" onClick={() => document.getElementById("history")?.scrollIntoView({ behavior: "smooth" })}><Pill size={13} /> History</Button>} />
      <div className="notice-banner warning"><Sparkles size={14} /><span><b>Simulated AI demonstration.</b> Uploaded files stay in your browser. The fields below are fictional sample data, not a diagnosis or a reading from a trained model.</span></div>
      <div className="scanner-layout">
        <section className="upload-panel">
          <h2>Upload a prescription</h2>
          <p>Drop an image to preview it, or open the sample document.</p>
          {image ? <Image className="uploaded-preview" src={image} alt={`Local preview of ${fileName}`} width={520} height={280} unoptimized /> : fileName ? (
            <div className="demo-document">
              <div className="demo-document-top"><span>DEMO CLINIC · DHAKA</span><FileImage size={13} /></div>
              <h3>Sample prescription</h3>
              <p>Patient: <span className="demo-scribble">Samira Rahman</span><br />Date: 12 May 2026</p>
              <p className="demo-scribble">Metformin 500 mg — 1 tab, twice daily, 30 days<br />Vitamin D3 1000 IU — 1 tab, once daily, 14 days</p>
            </div>
          ) : (
            <div className={`upload-zone${dragging ? " dragging" : ""}`} onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(event) => { event.preventDefault(); setDragging(false); begin(event.dataTransfer.files[0]); }}>
              <span className="upload-icon"><Upload size={18} /></span>
              <strong>Drop a prescription image here</strong>
              <small>JPG, PNG, or PDF · preview only</small>
              <Button type="button" onClick={() => fileInput.current?.click()}><FileImage size={12} /> Browse image</Button>
            </div>
          )}
          <input ref={fileInput} type="file" accept="image/*,application/pdf" hidden onChange={onFile} />
          <button type="button" className="sample-button" onClick={() => begin()}><Sparkles size={13} /> Use sample prescription</button>
          {fileName ? <button type="button" className="sample-button" onClick={() => { setStatus("empty"); setFileName(""); setImage(null); }}>Clear preview</button> : null}
          <div className="prescription-note"><ShieldCheck size={13} /><span>Files are not uploaded to a server. This screen does not perform OCR.</span></div>
        </section>
        <section className="scan-result">
          <div className="scan-result-header">
            <div><h2>Extracted medicine information</h2><p>Edit any field, then confirm the sample list.</p></div>
            {status === "ready" ? <span className="scan-status"><BadgeCheck size={11} /> Simulated result</span> : null}
          </div>
          {status === "empty" ? <div className="empty-state"><span className="upload-icon"><FileText size={18} /></span><b>Review starts here</b><p>Choose the sample prescription to see editable demo fields and confidence labels.</p></div> : null}
          {status === "processing" ? <div className="processing-state"><span className="processing-spinner" /><b>{steps[step]}</b><p>This animation is a product demonstration. No model is analyzing the file.</p></div> : null}
          {status === "ready" ? (
            <>
              {medicines.map((medicine, index) => (
                <fieldset className="extract-card" key={medicine.id}>
                  <legend>Medicine {index + 1}</legend>
                  <div className="medicine-fields">
                    {fields.map((field) => {
                      const confidence = medicine.confidence[field];
                      const uncertain = confidence < 0.75;
                      return (
                        <div className={`field${field === "instructions" ? " full" : ""}`} key={field}>
                          <label htmlFor={`${medicine.id}-${field}`}>{labels[field]} <span className={uncertain ? "confidence-hint" : "confidence-ok"}>{uncertain ? <><AlertCircle size={10} /> Verify · {Math.round(confidence * 100)}%</> : `${Math.round(confidence * 100)}% sample confidence`}</span></label>
                          <input id={`${medicine.id}-${field}`} className={uncertain ? "needs-review" : ""} value={medicine[field]} onChange={(event) => update(medicine.id, field, event.target.value)} />
                        </div>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
              <div className="confirm-row">
                <small>Confidence percentages are illustrative.</small>
                <Button type="button" variant="primary" onClick={confirm}><Check size={13} /> Confirm medicines</Button>
              </div>
              {confirmed ? <div className="notice-banner"><Check size={13} /><span>Added to My medications for this browser session. No health record was stored on a server.</span></div> : null}
            </>
          ) : null}
        </section>
      </div>
      <Panel title="Prescription history" subtitle="Fictional records for the demo" className="prescription-history">
        <div id="history">
          <DataTable columns={["Prescription", "Provider", "Date", "Status", ""]}>
            {prescriptionHistory.map((item) => (
              <tr key={item.id}>
                <td><span className="table-primary">{item.title}</span><span className="table-secondary">{item.medicineCount} medicines</span></td>
                <td>{item.provider}</td>
                <td>{item.date}</td>
                <td><StatusBadge tone={item.status === "Reviewed" ? "success" : "neutral"}>{item.status}</StatusBadge></td>
                <td><button type="button" className="table-action-link" onClick={() => openHistory(item.id)}>{historyOpen === item.id ? "Showing" : "Review"}</button></td>
              </tr>
            ))}
          </DataTable>
        </div>
      </Panel>
    </>
  );
}
