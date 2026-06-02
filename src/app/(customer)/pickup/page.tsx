"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, Truck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { deliveryRequests } from "@/lib/data/dummy";
import { formatDateTime } from "@/lib/format";
import { toast } from "sonner";

const statusLabels: Record<string, string> = {
  waiting_pickup: "Menunggu pickup",
  courier_enroute: "Kurir menuju lokasi",
  received: "Laundry diterima",
  delivering: "Sedang diantar",
  done: "Selesai",
};

export default function PickupPage() {
  const [address, setAddress] = useState("Jl. Melati No. 8, Jakarta Selatan");

  const handleSubmit = (type: string) => {
    toast.success(
      `Request ${type === "pickup" ? "pickup" : "delivery"} berhasil!`,
      { description: "Kurir akan menghubungi Anda via WhatsApp" }
    );
  };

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
        <h1 className="text-xl font-bold">Pickup & Delivery</h1>
        <p className="text-sm text-muted-foreground">
          Request penjemputan atau pengantaran laundry
        </p>
      </div>

      <Tabs defaultValue="pickup">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pickup">Request Pickup</TabsTrigger>
          <TabsTrigger value="delivery">Request Delivery</TabsTrigger>
        </TabsList>
        <TabsContent value="pickup" className="mt-4 space-y-4">
          <Card>
            <CardContent className="space-y-4 p-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> Alamat Pickup
                </Label>
                <Textarea value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> Jadwal
                </Label>
                <Input type="datetime-local" defaultValue="2026-06-02T14:00" />
              </div>
              <Button className="w-full gap-2" onClick={() => handleSubmit("pickup")}>
                <Truck className="h-4 w-4" />
                Request Pickup
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="delivery" className="mt-4 space-y-4">
          <Card>
            <CardContent className="space-y-4 p-4">
              <div className="space-y-2">
                <Label>Alamat Pengantaran</Label>
                <Textarea value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Jadwal</Label>
                <Input type="datetime-local" defaultValue="2026-06-02T19:00" />
              </div>
              <Button className="w-full gap-2" onClick={() => handleSubmit("delivery")}>
                <Truck className="h-4 w-4" />
                Request Delivery
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <section>
        <h2 className="mb-3 font-semibold">Tracking Aktif</h2>
        <div className="space-y-2">
          {deliveryRequests.map((d) => (
            <Card key={d.id} className="border-border/60">
              <CardHeader className="p-4 pb-2">
                <div className="flex justify-between">
                  <CardTitle className="text-sm capitalize">
                    {d.type === "pickup" ? "Pickup" : "Delivery"}
                  </CardTitle>
                  <Badge variant="outline">
                    {statusLabels[d.status] ?? d.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-xs text-muted-foreground">{d.address}</p>
                <p className="mt-1 text-xs">
                  {formatDateTime(d.scheduledAt)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
