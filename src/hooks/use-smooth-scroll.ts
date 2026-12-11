"use client";

import { useContext } from "react";
import { ScrollContext } from "@/components/providers/scroll-context";

export function useSmoothScroll() {
  const controller = useContext(ScrollContext);
  if (!controller) throw new Error("useSmoothScroll requires SmoothScrollProvider.");
  return controller;
}
