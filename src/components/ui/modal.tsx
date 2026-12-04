"use client";

import { X } from "lucide-react";
import { useEffect } from "react";

export function Modal({ title, description, onClose, children }: { title: string; description: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-head">
          <div><h2 id="modal-title">{title}</h2><p>{description}</p></div>
          <button className="icon-close" type="button" aria-label="Close dialog" onClick={onClose}><X size={14} /></button>
        </div>
        {children}
      </section>
    </div>
  );
}
