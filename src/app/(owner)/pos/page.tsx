"use client";

import { useState } from "react";
import {
  Plus,
  Minus,
  Trash2,
  Camera,
  Scale,
  Receipt,
  MessageCircle,
  QrCode,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { customers, servicePrices } from "@/lib/data/dummy";
import { formatCurrency } from "@/lib/format";
import { toast } from "sonner";

interface CartItem {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export default function POSPage() {
  const [serviceType, setServiceType] = useState("kiloan");
  const [weight, setWeight] = useState(3);
  const [customerId, setCustomerId] = useState("c1");
  const [paymentMethod, setPaymentMethod] = useState("qris");
  const [notes, setNotes] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [express, setExpress] = useState(false);

  const addKiloan = () => {
    const price = weight * servicePrices.kiloan * (express ? 2 : 1);
    setCart([
      ...cart,
      {
        id: `item-${Date.now()}`,
        name: `Laundry Kiloan ${weight} kg${express ? " (Express)" : ""}`,
        qty: 1,
        price,
      },
    ]);
  };

  const addSatuan = (name: string, price: number) => {
    setCart([
      ...cart,
      { id: `item-${Date.now()}`, name, qty: 1, price },
    ]);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    toast.success("Transaksi berhasil!", {
      description: `Invoice INV-2026-${Date.now().toString().slice(-4)} · Nota digital terkirim via WhatsApp`,
    });
    setCart([]);
  };

  return (
    <div className="grid gap-6 p-4 lg:grid-cols-3 lg:p-6">
      <div className="space-y-4 lg:col-span-2">
        <Card className="border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Data Pelanggan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Pelanggan</Label>
                <Select
                  value={customerId}
                  onValueChange={(v) => v && setCustomerId(v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {customers.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name} · {c.phone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Jenis Layanan</Label>
                <Select
                  value={serviceType}
                  onValueChange={(v) => v && setServiceType(v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kiloan">Kiloan</SelectItem>
                    <SelectItem value="satuan">Satuan</SelectItem>
                    <SelectItem value="express">Express</SelectItem>
                    <SelectItem value="karpet">Karpet</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-1">
                <Camera className="h-4 w-4" /> Foto Barang
              </Button>
              <Button variant="outline" size="sm" className="gap-1">
                <Scale className="h-4 w-4" /> Foto Timbangan
              </Button>
            </div>
            <div className="space-y-2">
              <Label>Catatan Kondisi Barang</Label>
              <Textarea
                placeholder="Contoh: Ada noda kopi di kemeja putih..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Tambah Layanan</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={serviceType} onValueChange={setServiceType}>
              <TabsList className="mb-4">
                <TabsTrigger value="kiloan">Kiloan</TabsTrigger>
                <TabsTrigger value="satuan">Satuan</TabsTrigger>
                <TabsTrigger value="express">Express</TabsTrigger>
                <TabsTrigger value="karpet">Karpet</TabsTrigger>
              </TabsList>
              <TabsContent value="kiloan" className="space-y-4">
                <div className="flex items-end gap-4">
                  <div className="space-y-2">
                    <Label>Berat (kg)</Label>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setWeight(Math.max(0.5, weight - 0.5))}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Input
                        type="number"
                        value={weight}
                        onChange={(e) => setWeight(Number(e.target.value))}
                        className="w-20 text-center"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setWeight(weight + 0.5)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="express"
                      checked={express}
                      onChange={(e) => setExpress(e.target.checked)}
                      className="rounded"
                    />
                    <Label htmlFor="express">Express (2x harga)</Label>
                  </div>
                  <Button onClick={addKiloan}>
                    Tambah · {formatCurrency(weight * servicePrices.kiloan * (express ? 2 : 1))}
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="satuan">
                <div className="grid gap-2 sm:grid-cols-2">
                  {Object.entries(servicePrices.satuan).map(([key, price]) => (
                    <Button
                      key={key}
                      variant="outline"
                      className="justify-between"
                      onClick={() =>
                        addSatuan(
                          key.charAt(0).toUpperCase() + key.slice(1),
                          price
                        )
                      }
                    >
                      <span className="capitalize">{key}</span>
                      <span>{formatCurrency(price)}</span>
                    </Button>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="express">
                <p className="mb-3 text-sm text-muted-foreground">
                  Express: harga kiloan × 2, selesai dalam 24 jam
                </p>
                <Button onClick={() => { setExpress(true); addKiloan(); }}>
                  Tambah Express {weight} kg
                </Button>
              </TabsContent>
              <TabsContent value="karpet">
                <Button
                  onClick={() =>
                    addSatuan("Karpet (per m²)", servicePrices.karpet)
                  }
                >
                  Tambah Karpet · {formatCurrency(servicePrices.karpet)}/m²
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <Card className="border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Keranjang</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {cart.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Belum ada item
              </p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatCurrency(item.price)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() =>
                      setCart(cart.filter((c) => c.id !== item.id))
                    }
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))
            )}
            <Separator />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className="space-y-2">
              <Label>Metode Pembayaran</Label>
              <Select
                value={paymentMethod}
                onValueChange={(v) => v && setPaymentMethod(v)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="qris">QRIS</SelectItem>
                  <SelectItem value="transfer">Transfer</SelectItem>
                  <SelectItem value="ewallet">E-wallet</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="w-full gap-2" disabled={cart.length === 0} onClick={handleCheckout}>
              <Receipt className="h-4 w-4" />
              Bayar & Cetak Nota
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 gap-1">
                <MessageCircle className="h-3 w-3" /> WhatsApp
              </Button>
              <Button variant="outline" size="sm" className="flex-1 gap-1">
                <QrCode className="h-3 w-3" /> QR Tracking
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="border-dashed border-primary/30 bg-primary/5">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">
              Nota digital berisi: nomor invoice, detail layanan, berat, harga,
              estimasi selesai, dan QR tracking untuk pelanggan.
            </p>
            <Badge className="mt-2" variant="secondary">
              WhatsApp Automation Ready
            </Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
