"use client";

import { Bell } from "lucide-react";
import { useState } from "react";

const notes = [
  "12:30 PM medication reminder is on today’s sample schedule.",
  "A sample care visit is listed for this week.",
  "Pharmacy availability on this prototype is sample data.",
];

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  return (
    <div className="notification-wrap">
      <button className="header-icon" type="button" aria-label="Notifications" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <Bell size={16} /><span className="header-notice" />
      </button>
      {open ? (
        <div className="notification-popover" role="region" aria-label="Notifications">
          <b>Sample notifications</b>
          {notes.map((note, index) => <p key={note}><span className={`notification-dot${index === 1 ? " blue" : ""}`} />{note}</p>)}
        </div>
      ) : null}
    </div>
  );
}
