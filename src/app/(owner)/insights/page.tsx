import {
  Sparkles,
  TrendingDown,
  TrendingUp,
  Minus,
  Brain,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { aiInsights } from "@/lib/data/dummy";
import { cn } from "@/lib/utils";

export default function InsightsPage() {
  return (
    <div className="space-y-6 p-4 lg:p-6">
      <Card className="border-primary/20 bg-gradient-to-br from-primary/10 via-transparent to-transparent">
        <CardContent className="flex items-center gap-4 p-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Brain className="h-7 w-7" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">AI-Powered Business Intelligence</h3>
            <p className="text-sm text-muted-foreground">
              Prediksi churn, jam sibuk, estimasi selesai, dan insight pelanggan
              berbasis data operasional laundry Anda.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {aiInsights.map((insight) => (
          <Card key={insight.id} className="border-border/60 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <Sparkles className="h-5 w-5 text-primary" />
                {insight.trend === "up" && (
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                )}
                {insight.trend === "down" && (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                )}
                {insight.trend === "neutral" && (
                  <Minus className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
              <CardTitle className="text-base">{insight.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{insight.description}</p>
              {insight.value && (
                <Badge
                  className={cn(
                    "mt-3",
                    insight.trend === "up" && "bg-emerald-100 text-emerald-800",
                    insight.trend === "down" && "bg-red-100 text-red-800"
                  )}
                >
                  {insight.value}
                </Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Smart Prediction</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-lg border p-3">
              <p className="font-medium">Pelanggan berisiko churn</p>
              <p className="text-muted-foreground">
                5 pelanggan tidak order &gt;30 hari. Rekomendasi: kirim voucher
                WINBACK15.
              </p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="font-medium">Estimasi selesai laundry</p>
              <p className="text-muted-foreground">
                Order express rata-rata selesai 18 jam. Order reguler 48 jam.
                Akurasi prediksi 94%.
              </p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="font-medium">Jam sibuk operasional</p>
              <p className="text-muted-foreground">
                Peak: 09:00–11:00 & 17:00–19:00. Pertimbangkan shift tambahan
                Sabtu pagi.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Customer Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-lg border p-3">
              <p className="font-medium">Top Customer</p>
              <p className="text-muted-foreground">
                Budi Santoso — LTV Rp 4.25 juta, 47 transaksi, tier Platinum
              </p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="font-medium">Mulai tidak aktif</p>
              <p className="text-muted-foreground">
                Rizky Hidayat, 2 pelanggan lain — frekuensi turun 50%
              </p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="font-medium">Layanan & hari terlaris</p>
              <p className="text-muted-foreground">
                Kiloan 68% · Hari teramai: Sabtu (42 order rata-rata)
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
