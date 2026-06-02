"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { OwnerSidebar } from "@/components/layout/owner-sidebar";
import { OwnerHeader } from "@/components/layout/owner-header";
import { Sheet, SheetContent } from "@/components/ui/sheet";

const pageMeta: Record<string, { title: string; subtitle?: string }> = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Ringkasan operasional & KPI bisnis",
  },
  "/workflow": {
    title: "Workflow Board",
    subtitle: "Kelola proses laundry dengan Kanban",
  },
  "/pos": {
    title: "Point of Sale",
    subtitle: "Transaksi laundry kiloan, satuan & express",
  },
  "/customers": {
    title: "Manajemen Pelanggan",
    subtitle: "Data pelanggan, segmentasi & membership",
  },
  "/complaints": {
    title: "Manajemen Komplain",
    subtitle: "Tangani komplain pelanggan",
  },
  "/employees": {
    title: "Manajemen Karyawan",
    subtitle: "Kasir, operator, kurir & produktivitas",
  },
  "/finance": {
    title: "Keuangan",
    subtitle: "Pendapatan, pengeluaran & laporan laba rugi",
  },
  "/marketing": {
    title: "Marketing Automation",
    subtitle: "Broadcast, promo & kampanye otomatis",
  },
  "/insights": {
    title: "AI Insights",
    subtitle: "Prediksi & analitik cerdas",
  },
};

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const meta = pageMeta[pathname] ?? { title: "LaundryFlow" };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <div className="hidden lg:block">
        <OwnerSidebar />
      </div>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-64 p-0" showCloseButton={false}>
          <OwnerSidebar onClose={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <OwnerHeader
          title={meta.title}
          subtitle={meta.subtitle}
          onMenuClick={() => setMobileOpen(true)}
        />
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
