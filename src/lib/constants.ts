import type { OrderStatus } from "./types";

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  new: "bg-slate-100 text-slate-700",
  waiting_wash: "bg-amber-100 text-amber-800",
  washing: "bg-blue-100 text-blue-800",
  drying: "bg-cyan-100 text-cyan-800",
  ironing: "bg-violet-100 text-violet-800",
  packing: "bg-orange-100 text-orange-800",
  ready: "bg-emerald-100 text-emerald-800",
  delivery: "bg-indigo-100 text-indigo-800",
  completed: "bg-gray-100 text-gray-600",
};

export const MEMBERSHIP_COLORS = {
  Silver: "bg-slate-200 text-slate-700",
  Gold: "bg-amber-200 text-amber-900",
  Platinum: "bg-violet-200 text-violet-900",
};

export const SEGMENT_LABELS = {
  new: "Pelanggan Baru",
  active: "Pelanggan Aktif",
  loyal: "Pelanggan Loyal",
  inactive: "Tidak Aktif",
};
