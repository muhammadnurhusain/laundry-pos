import Link from "next/link";
import {
  Package,
  Gift,
  Star,
  Truck,
  History,
  CreditCard,
  QrCode,
  ChevronRight,
  Clock,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { MembershipBadge } from "@/components/shared/membership-badge";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  demoCustomer,
  demoCustomerOrders,
  vouchers,
  deliveryRequests,
} from "@/lib/data/dummy";
import { formatCurrency, formatDateTime } from "@/lib/format";

export default function CustomerPortalPage() {
  const activeOrder = demoCustomerOrders.find(
    (o) => o.status !== "completed"
  );
  const pointsToNext = 3000 - demoCustomer.points;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-6 text-primary-foreground">
        <p className="text-sm opacity-90">Selamat datang,</p>
        <h1 className="text-2xl font-bold">{demoCustomer.name}</h1>
        <div className="mt-3 flex items-center gap-2">
          <MembershipBadge tier={demoCustomer.membership} />
          <Badge className="bg-white/20 text-white">
            <Star className="mr-1 h-3 w-3" />
            {demoCustomer.points} poin
          </Badge>
        </div>
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-xs opacity-90">
            <span>Menuju Platinum</span>
            <span>{demoCustomer.points} / 3000</span>
          </div>
          <Progress
            value={(demoCustomer.points / 3000) * 100}
            className="h-2 bg-white/20"
          />
          <p className="mt-1 text-xs opacity-75">
            {pointsToNext} poin lagi untuk tier berikutnya
          </p>
        </div>
      </div>

      {activeOrder && (
        <Card className="overflow-hidden border-primary/20 shadow-md">
          <div className="bg-primary/5 px-4 py-2">
            <p className="text-xs font-medium text-primary">Order Aktif</p>
          </div>
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold">{activeOrder.invoiceNumber}</p>
                <p className="text-sm text-muted-foreground capitalize">
                  {activeOrder.serviceType}
                  {activeOrder.weight && ` · ${activeOrder.weight} kg`}
                </p>
              </div>
              <StatusBadge status={activeOrder.status} />
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              Estimasi selesai:{" "}
              {formatDateTime(activeOrder.estimatedFinish)}
            </div>
            <Link
              href={`/track/${activeOrder.id}`}
              className={cn(buttonVariants(), "mt-4 w-full")}
            >
              Lacak Status <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-3">
        {[
          { href: "/track/o1", icon: Package, label: "Tracking" },
          { href: "/portal#history", icon: History, label: "Riwayat" },
          { href: "/portal#payments", icon: CreditCard, label: "Pembayaran" },
          { href: "/pickup", icon: Truck, label: "Pickup/Delivery" },
        ].map((item) => (
          <Link key={item.label} href={item.href}>
            <Card className="border-border/60 transition-colors hover:bg-muted/50">
              <CardContent className="flex flex-col items-center gap-2 p-4">
                <item.icon className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium">{item.label}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <section id="history">
        <h2 className="mb-3 font-semibold">Riwayat Transaksi</h2>
        <div className="space-y-2">
          {demoCustomerOrders.map((order) => (
            <Link key={order.id} href={`/track/${order.id}`}>
              <Card className="border-border/60 transition-colors hover:bg-muted/30">
                <CardContent className="flex items-center justify-between p-4">
                  <div>
                    <p className="text-sm font-medium">{order.invoiceNumber}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDateTime(order.createdAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">
                      {formatCurrency(order.totalPrice)}
                    </p>
                    <StatusBadge status={order.status} />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 flex items-center gap-2 font-semibold">
          <Gift className="h-4 w-4" /> Voucher Aktif
        </h2>
        <div className="space-y-2">
          {vouchers
            .filter((v) => v.active)
            .map((v) => (
              <Card
                key={v.id}
                className="border-dashed border-primary/40 bg-primary/5"
              >
                <CardContent className="flex items-center justify-between p-4">
                  <div>
                    <p className="font-mono font-bold text-primary">{v.code}</p>
                    <p className="text-xs text-muted-foreground">
                      Diskon {v.discount}%
                    </p>
                  </div>
                  <Badge>Active</Badge>
                </CardContent>
              </Card>
            ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 font-semibold">Pickup & Delivery</h2>
        {deliveryRequests
          .filter((d) => d.customerName === demoCustomer.name)
          .map((d) => (
            <Card key={d.id} className="mb-2 border-border/60">
              <CardContent className="p-4">
                <div className="flex justify-between">
                  <span className="text-sm font-medium capitalize">
                    {d.type === "pickup" ? "Pickup" : "Delivery"}
                  </span>
                  <Badge variant="outline">{d.status.replace("_", " ")}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{d.address}</p>
              </CardContent>
            </Card>
          ))}
      </section>

      <Card className="border-border/60">
        <CardContent className="flex items-center gap-4 p-4">
          <QrCode className="h-12 w-12 text-muted-foreground" />
          <div>
            <p className="text-sm font-medium">Akses via QR Code</p>
            <p className="text-xs text-muted-foreground">
              Scan QR di nota untuk membuka portal ini
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
