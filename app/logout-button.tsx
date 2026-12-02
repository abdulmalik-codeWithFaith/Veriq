"use client";

import { useState } from "react";

export function LogoutButton({ className }: { className?: string }) {
  const [busy, setBusy] = useState(false);

  async function logout() {
    setBusy(true);
    try {
      await fetch("/api/session", { method: "DELETE" });
    } finally {
      // A full reload, so the header and every page forget the old login.
      window.location.assign("/");
    }
  }

  return (
    <button type="button" onClick={logout} disabled={busy} className={className}>
      {busy ? "Logging out" : "Log out"}
    </button>
  );
}