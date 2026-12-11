"use client";
import { useSyncExternalStore } from "react";
const formatter = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", hour: "numeric", minute: "2-digit", hour12: true });
function subscribe(onChange: () => void) { const timer = window.setInterval(onChange, 1000); return () => window.clearInterval(timer); }
function snapshot() { return Math.floor(Date.now() / 60_000); }
function serverSnapshot() { return null; }
export function PhilippineClock({ fixedTime }: { fixedTime?: string }) {
 const minute = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
 const date = fixedTime ? new Date(fixedTime) : minute === null ? null : new Date(minute * 60_000);
 return <time className="ph-clock" dateTime={date?.toISOString()} aria-label={date ? "Philippine time " + formatter.format(date) : "Philippine time"}>{date ? formatter.format(date) : "--:-- --"}</time>;
}
