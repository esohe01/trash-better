"use client";

import { useSyncExternalStore } from "react";

const subscribeToTime = (callback: () => void) => {
  const timer = window.setInterval(callback, 60_000);
  return () => window.clearInterval(timer);
};

function getLocalGreeting() {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

export function HomeGreeting({ name }: { name: string }) {
  const firstName = name.trim().split(/\s+/).slice(0, 1).join(" ") || "there";
  const greeting = useSyncExternalStore(subscribeToTime, getLocalGreeting, () => "Good morning");
  return <header className="home-v1__greeting"><h1>{greeting}, <em>{firstName}</em></h1><p>What would you like to do today?</p></header>;
}
