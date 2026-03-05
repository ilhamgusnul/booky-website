import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import dayjs from "dayjs";
import "dayjs/locale/id";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date, format = "D MMM YYYY") {
  return dayjs(date).format(format);
}

export function formatDateTime(
  date: string | Date,
  format = "D MMM YYYY, HH:mm",
) {
  return dayjs(date).format(format);
}

export function formatDateID(date: string | Date, format = "D MMM YYYY") {
  return dayjs(date).locale("id").format(format);
}

export function truncateText(text: string, maxLength: number) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "...";
}

export function getInitials(name?: string) {
  if (!name) return "U";
  const parts = name.trim().split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}
