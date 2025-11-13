// src/mobile/DeepLinks.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { Capacitor } from "@capacitor/core";
import { App as CapApp } from "@capacitor/app";
import { Browser } from "@capacitor/browser";

export default function DeepLinks() {
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const sub = CapApp.addListener("appUrlOpen", async ({ url }) => {
      try {
        if (!url) return;
        // Example: pubhub://app/matches?pay=success&pid=abc
        const u = new URL(url);
        // Map pubhub://app/<path> to React Router path
        const path = u.pathname || "/";
        const query = u.search || "";
        navigate(path + query, { replace: true });
        // Close Stripe browser if it’s still open
        try { await Browser.close(); } catch {}
      } catch (e) {
        console.warn("Deep link parse failed:", e);
      }
    });

    return () => sub.remove();
  }, [navigate]);

  return null;
}