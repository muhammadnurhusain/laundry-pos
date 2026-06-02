import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Camera, Scale, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { OrderTimeline } from "@/components/customer/order-timeline";
import { StatusBadge } from "@/components/shared/status-badge";
import { orders } from "@/lib/data/dummy";
import { formatCurrency, formatDateTime } from "@/lib/format";

export default async function TrackOrderPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const order = orders.find((o) => o.id === orderId);

  if (!order) notFound();

  return (
    <div className="space-y-6">
      <Link
        href="/portal"
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "-ml-2"
        )}
      >
        <ArrowLeft className="mr-1 h-4 w-4" /> Kembali
      </Link>

      <div>
        <p className="text-sm text-muted-foreground">{order.invoiceNumber}</p>
        <h1 className="text-xl font-bold">Tracking Laundry</h1>
        <div className="mt-2">
          <StatusBadge status={order.status} />
        </div>
      </div>

      <Card className="border-border/60 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Status Realtime</CardTitle>
        </CardHeader>
        <CardContent>
          <OrderTimeline timeline={order.timeline} currentStatus={order.status} />
        </CardContent>
      </Card>

      <Card className="border-border/60 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Detail Order</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Layanan</span>
            <span className="capitalize font-medium">{order.serviceType}</span>
          </div>
          {order.weight && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Berat</span>
              <span className="font-medium">{order.weight} kg</span>
            </div>
          )}
          {order.items && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Item</span>
              <span className="text-right font-medium">{order.items.join(", ")}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total</span>
            <span className="font-bold">{formatCurrency(order.totalPrice)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Estimasi selesai</span>
            <span>{formatDateTime(order.estimatedFinish)}</span>
          </div>
          {order.express && (
            <Badge className="bg-amber-500/15 text-amber-700">Express</Badge>
          )}
        </CardContent>
      </Card>

      {(order.photos || order.notes) && (
        <Card className="border-border/60 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Transparansi Transaksi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {order.notes && (
              <div className="flex gap-2 rounded-lg bg-muted/50 p-3 text-sm">
                <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                <p>{order.notes}</p>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex aspect-square flex-col items-center justify-center rounded-xl border border-dashed bg-muted/30">
                <Camera className="h-8 w-8 text-muted-foreground" />
                <p className="mt-2 text-xs text-muted-foreground">Foto Barang</p>
              </div>
              <div className="flex aspect-square flex-col items-center justify-center rounded-xl border border-dashed bg-muted/30">
                <Scale className="h-8 w-8 text-muted-foreground" />
                <p className="mt-2 text-xs text-muted-foreground">
                  Foto Timbangan
                  {order.weight && ` · ${order.weight} kg`}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4 text-center text-sm text-muted-foreground">
          Notifikasi WhatsApp otomatis dikirim setiap perubahan status laundry
          Anda.
        </CardContent>
      </Card>
    </div>
  );
}
