"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Kanban,
  ShoppingCart,
  Users,
  MessageSquareWarning,
  UserCog,
  Wallet,
  Megaphone,
  Sparkles,
  Droplets,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/workflow", label: "Workflow", icon: Kanban },
  { href: "/pos", label: "POS", icon: ShoppingCart },
  { href: "/customers", label: "Pelanggan", icon: Users },
  { href: "/complaints", label: "Komplain", icon: MessageSquareWarning },
  { href: "/employees", label: "Karyawan", icon: UserCog },
  { href: "/finance", label: "Keuangan", icon: Wallet },
  { href: "/marketing", label: "Marketing", icon: Megaphone },
  { href: "/insights", label: "AI Insights", icon: Sparkles },
];

interface OwnerSidebarProps {
  onClose?: () => void;
}

export function OwnerSidebar({ onClose }: OwnerSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-border bg-sidebar">
      <div className="flex h-16 items-center justify-between gap-2 border-b border-sidebar-border px-4">
        <Link href="/dashboard" className="flex items-center gap-2" onClick={onClose}>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Droplets className="h-5 w-5" />
          </div>
          <div>
            <span className="font-semibold tracking-tight">LaundryFlow</span>
            <p className="text-[10px] text-muted-foreground">SaaS POS Laundry</p>
          </div>
        </Link>
        {onClose && (
          <Button variant="ghost" size="icon-sm" className="lg:hidden" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-sidebar-border p-3">
        <Link
          href="/portal"
          onClick={onClose}
          className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-sidebar-border px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-sidebar-accent/50 hover:text-foreground"
        >
          Lihat Customer Portal →
        </Link>
      </div>
    </aside>
  );
}
