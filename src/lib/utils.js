import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export const PRIORITY_COLORS = {
  low: "border-l-green-500 bg-green-50 dark:bg-green-950/20",
  medium: "border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950/20", 
  high: "border-l-red-500 bg-red-50 dark:bg-red-950/20"
}

export const PRIORITY_LABELS = {
  low: "Low",
  medium: "Medium", 
  high: "High"
}