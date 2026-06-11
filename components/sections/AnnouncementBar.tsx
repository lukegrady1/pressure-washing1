"use client";

import { useState } from "react";
import { X } from "@phosphor-icons/react";

// 28px volt bar, dismissible via state only (no storage APIs per spec).
export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="relative flex h-7 items-center justify-center bg-volt px-9 text-coal">
      <p className="truncate font-sans text-[0.75rem] font-bold uppercase tracking-[0.04em]">
        Spring slots filling fast — free quotes in under 60 seconds
      </p>
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-coal/80 hover:text-coal"
      >
        <X size={14} weight="bold" />
      </button>
    </div>
  );
}
