"use client";

import { createContext } from "react";

export type ScrollOptions = { immediate?: boolean; offset?: number; onComplete?: () => void };
export type ScrollController = {
  scrollTo: (target: number | HTMLElement, options?: ScrollOptions) => void;
  refresh: () => void;
  lock: () => () => void;
};

export const ScrollContext = createContext<ScrollController | null>(null);
