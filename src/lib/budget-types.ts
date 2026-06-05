import type { Home } from "@/components/icon";

export const kr = (n: number) => `${n.toLocaleString("da-DK")} kr.`;
export const krShort = (n: number) => `${n.toLocaleString("da-DK")} kr`;

export type Status = "ok" | "warn" | "over";

export type Category = {
  key: string;
  name: string;
  icon: typeof Home;
  budget: number;
  spent: number;
  status: Status;
  trend: { m: number; v: number }[];
  posts: Post[];
};

export type Post = {
  key: string;
  name: string;
  helper?: string;
  budget: number;
  spent: number;
  status: Status;
  trend: { m: number; v: number }[];
  items?: Item[];
  seneste?: Receipt[];
};

export type Item = {
  key: string;
  name: string;
  budget: number;
  spent: number;
  status: Status;
  trend: { m: number; v: number }[];
  typical?: number;
  loft?: number;
  faste?: { name: string; amount: number; cadence: string; next: string }[];
  seneste?: Receipt[];
};

export type ReceiptLine = { label: string; amount: number; tag?: string };

export type Receipt = {
  date: string;
  vendor: string;
  amount: number;
  account: string;
  lines: ReceiptLine[];
};

export type View =
  | { level: "overview" }
  | { level: "calendar" }
  | { level: "category"; cat: string }
  | { level: "post"; cat: string; post: string }
  | { level: "item"; cat: string; post: string; item: string }
  | { level: "receipt"; cat: string; post: string; item: string; receiptIndex: number };
