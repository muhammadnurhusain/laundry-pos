import { Megaphone, Gift, Cake, RefreshCw, Radio } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { marketingCampaigns } from "@/lib/data/dummy";
import type { MarketingCampaign } from "@/lib/types";

const typeIcons: Record<MarketingCampaign["type"], typeof Megaphone> = {
  broadcast: Radio,
  promo: Megaphone,
  voucher: Gift,
  birthday: Cake,
  winback: RefreshCw,
};

const typeLabels: Record<MarketingCampaign["type"], string> = {
  broadcast: "Broadcast WA",
  promo: "Promo",
  voucher: "Voucher Otomatis",
  birthday: "Birthday",
  winback: "Win-back",
};

const statusColors = {
  active: "bg-emerald-100 text-emerald-800",
  scheduled: "bg-blue-100 text-blue-800",
  completed: "bg-gray-100 text-gray-600",
};

export default function MarketingPage() {
  return (
    <div className="space-y-6 p-4 lg:p-6">
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-transparent shadow-sm">
        <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold">Win-back Campaign Aktif</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              &quot;Sudah 30 hari tidak laundry, kirim voucher 10%.&quot; — 45
              pelanggan ditargetkan
            </p>
          </div>
          <Button>Buat Kampanye Baru</Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {marketingCampaigns.map((campaign) => {
          const Icon = typeIcons[campaign.type];
          const openRate =
            campaign.sent > 0
              ? Math.round((campaign.opened / campaign.sent) * 100)
              : 0;
          const convertRate =
            campaign.sent > 0
              ? Math.round((campaign.converted / campaign.sent) * 100)
              : 0;

          return (
            <Card key={campaign.id} className="border-border/60 shadow-sm">
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{campaign.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {typeLabels[campaign.type]}
                    </p>
                  </div>
                </div>
                <Badge className={statusColors[campaign.status]}>
                  {campaign.status}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-muted/50 p-2">
                    <p className="text-lg font-bold">{campaign.sent}</p>
                    <p className="text-[10px] text-muted-foreground">Terkirim</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-2">
                    <p className="text-lg font-bold">{campaign.opened}</p>
                    <p className="text-[10px] text-muted-foreground">Dibuka</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-2">
                    <p className="text-lg font-bold">{campaign.converted}</p>
                    <p className="text-[10px] text-muted-foreground">Konversi</p>
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span>Open rate</span>
                    <span>{openRate}%</span>
                  </div>
                  <Progress value={openRate} className="h-1.5" />
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span>Conversion rate</span>
                    <span>{convertRate}%</span>
                  </div>
                  <Progress value={convertRate} className="h-1.5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Template WhatsApp (Preview)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            "Order diterima — Halo {nama}, order {invoice} telah kami terima.",
            "Laundry sedang diproses — Order Anda sedang dalam proses pengerjaan.",
            "Laundry selesai — Order siap diambil/diantar. Estimasi: {waktu}.",
            "Reminder H+3 — Laundry Anda belum diambil. Segera ambil ya!",
          ].map((template, i) => (
            <div
              key={i}
              className="rounded-lg border border-border/60 bg-muted/30 p-3 text-sm"
            >
              {template}
            </div>
          ))}
          <p className="text-xs text-muted-foreground">
            Template dapat diubah oleh owner (integrasi WhatsApp Business API —
            coming soon)
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
