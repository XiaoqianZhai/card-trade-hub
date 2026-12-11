import type { CardCondition } from "@/app/generated/prisma/enums";

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

const CONDITION_LABELS: Record<CardCondition, string> = {
  MINT: "Mint",
  NEAR_MINT: "Near mint",
  GOOD: "Good",
  PLAYED: "Played",
};

export function formatCondition(condition: keyof typeof CONDITION_LABELS): string {
  return CONDITION_LABELS[condition] ?? condition;
}

export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function formatDateShort(date: Date): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(date);
}

const TYPE_LABELS = {
  SELL: "For sale",
  TRADE: "For trade",
  WANT: "Wanted",
} as const;

export function formatListingType(type: keyof typeof TYPE_LABELS): string {
  return TYPE_LABELS[type] ?? type;
}

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatMonth(month: string): string {
  return `${MONTH_LABELS[Number(month.slice(5, 7)) - 1] ?? month} ${month.slice(0, 4)}`;
}
