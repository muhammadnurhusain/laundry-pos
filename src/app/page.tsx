import Link from "next/link";
import {
  Droplets,
  ArrowRight,
  BarChart3,
  Smartphone,
  MessageCircle,
  Sparkles,
  Kanban,
  ShoppingCart,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: BarChart3,
    title: "Owner Dashboard",
    description: "KPI real-time, chart omzet, dan visibilitas penuh operasional.",
  },
  {
    icon: Kanban,
    title: "Workflow Board",
    description: "Kanban drag-and-drop untuk kelola proses laundry.",
  },
  {
    icon: ShoppingCart,
    title: "POS Modern",
    description: "Kiloan, satuan, express, karpet dengan nota digital.",
  },
  {
    icon: Smartphone,
    title: "Customer Portal",
    description: "Tracking realtime, loyalty, voucher, pickup & delivery.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Automation",
    description: "Notifikasi otomatis setiap perubahan status laundry.",
  },
  {
    icon: Sparkles,
    title: "AI Insights",
    description: "Prediksi churn, jam sibuk, dan analitik pelanggan.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Droplets className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">LaundryFlow</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/portal"
              className={cn(buttonVariants({ variant: "ghost" }))}
            >
              Customer Portal
            </Link>
            <Link href="/dashboard" className={cn(buttonVariants())}>
              Masuk Dashboard <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-16 lg:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="mb-4" variant="secondary">
            SaaS POS Laundry · Frontend Preview
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Tingkatkan{" "}
            <span className="text-primary">Customer Experience</span> &{" "}
            <span className="text-primary">Owner Experience</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Platform operasional laundry modern — bukan sekadar mencatat transaksi,
            tapi membantu meningkatkan kepuasan pelanggan, mengurangi komplain, dan
            memberikan visibilitas penuh kepada pemilik usaha.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Owner Dashboard <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/portal"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
            >
              Coba Customer Portal
            </Link>
          </div>
        </div>

        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="border-border/60 transition-shadow hover:shadow-md"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-border/60 bg-muted/30 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center lg:px-6">
          <h2 className="text-2xl font-bold">Multi Branch Ready</h2>
          <p className="mt-2 text-muted-foreground">
            Kelola banyak cabang, outlet, dan kasir dalam satu dashboard terpusat.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {["Cabang Sudirman", "Cabang Kemang", "Cabang BSD"].map((b) => (
              <Badge key={b} variant="outline" className="px-4 py-2">
                {b}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground">
        LaundryFlow · Data dummy · Backend coming soon
      </footer>
    </div>
  );
}
