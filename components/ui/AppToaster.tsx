"use client";

import { Toaster } from "react-hot-toast";

/**
 * App-wide toast renderer with the Moonbow & Co theme. Mounted once in the root
 * layout. Positioned top-right with auto-dismiss; success uses the gold accent,
 * errors persist a little longer and use the sale-red icon.
 */
export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      gutter={10}
      toastOptions={{
        duration: 3500,
        style: {
          background: "#1a1a1a",
          color: "#fff",
          border: "1px solid rgba(201,168,76,0.25)",
          borderRadius: "2px",
          fontSize: "14px",
          padding: "10px 14px",
          maxWidth: "360px",
        },
        success: {
          iconTheme: { primary: "#c9a84c", secondary: "#1a1a1a" },
        },
        error: {
          duration: 5000,
          iconTheme: { primary: "#c0392b", secondary: "#fff" },
        },
      }}
    />
  );
}
