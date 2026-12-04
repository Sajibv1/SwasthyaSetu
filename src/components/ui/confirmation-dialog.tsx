"use client";

import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export function ConfirmationDialog({ title, description, confirmLabel, onConfirm, onClose }: { title: string; description: string; confirmLabel: string; onConfirm: () => void; onClose: () => void }) {
  return (
    <Modal title={title} description={description} onClose={onClose}>
      <div className="notice-banner warning">This action stays inside the demo session. Nothing is sent to a pharmacy or clinic.</div>
      <div className="modal-actions">
        <Button type="button" onClick={onClose}>Cancel</Button>
        <Button type="button" variant="primary" onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}
