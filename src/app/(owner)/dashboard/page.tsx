import Link from "next/link";
import {
  DollarSign,
  Package,
  Users,
  UserPlus,
  Repeat,
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  dashboardKPI,
  revenueChartData,
  orderChartData,
  orders,
  aiInsights,
} from "@/lib/data/dummy";
import { formatCurrency, formatRelative } from "@/lib/format";

export default function DashboardPage() {
  const recentOrders = orders
    .filter((o) => o.status !== "completed")
    .slice(0, 5);

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Omzet Hari Ini"
          value={formatCurrency(dashboardKPI.todayRevenue)}
          change="+12% vs kemarin"
          trend="up"
          icon={DollarSign}
          iconClassName="bg-emerald-500/10 text-emerald-600"
        />
        <KpiCard
          title="Omzet Bulan Ini"
          value={formatCurrency(dashboardKPI.monthRevenue)}
          change="+8% vs bulan lalu"
          trend="up"
          icon={DollarSign}
          iconClassName="bg-blue-500/10 text-blue-600"
        />
        <KpiCard
          title="Order Masuk Hari Ini"
          value={String(dashboardKPI.todayOrders)}
          change="3 express"
          trend="neutral"
          icon={Package}
        />
        <KpiCard
          title="Selesai Hari Ini"
          value={String(dashboardKPI.completedToday)}
          change="94% on-time"
          trend="up"
          icon={CheckCircle2}
          iconClassName="bg-emerald-500/10 text-emerald-600"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Belum Diambil"
          value={String(dashboardKPI.notPickedUp)}
          change="2 lewat H+3"
          trend="down"
          icon={Clock}
          iconClassName="bg-amber-500/10 text-amber-600"
        />
        <KpiCard
          title="Customer Aktif"
          value={String(dashboardKPI.activeCustomers)}
          icon={Users}
        />
        <KpiCard
          title="Customer Baru"
          value={String(dashboardKPI.newCustomers)}
          change="bulan ini"
          trend="up"
          icon={UserPlus}
          iconClassName="bg-violet-500/10 text-violet-600"
        />
        <KpiCard
          title="Repeat Customer Rate"
          value={`${dashboardKPI.repeatRate}%`}
          change="+2.1%"
          trend="up"
          icon={Repeat}
          iconClassName="bg-indigo-500/10 text-indigo-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart data={revenueChartData} type="revenue" />
        <RevenueChart data={orderChartData} type="orders" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border/60 shadow-sm lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Order Aktif</CardTitle>
            <Link
              href="/workflow"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              Lihat semua <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between rounded-lg border border-border/60 p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{order.customerName}</p>
                    <p className="text-xs text-muted-foreground">
                      {order.invoiceNumber} · {formatRelative(order.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">
                      {formatCurrency(order.totalPrice)}
                    </span>
                    <StatusBadge status={order.status} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">AI Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiInsights.slice(0, 4).map((insight) => (
              <div
                key={insight.id}
                className="rounded-lg border border-border/60 p-3"
              >
                <p className="text-sm font-medium">{insight.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {insight.description}
                </p>
              </div>
            ))}
            <Link
              href="/insights"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "w-full"
              )}
            >
              Lihat semua insight
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
