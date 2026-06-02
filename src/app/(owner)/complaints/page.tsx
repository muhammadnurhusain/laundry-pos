import { MessageSquareWarning } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { complaints } from "@/lib/data/dummy";
import { formatDateTime } from "@/lib/format";
import type { Complaint, ComplaintCategory, ComplaintStatus } from "@/lib/types";

const categoryLabels: Record<ComplaintCategory, string> = {
  lost: "Barang Hilang",
  swapped: "Barang Tertukar",
  damaged: "Barang Rusak",
  late: "Keterlambatan",
};

const statusLabels: Record<ComplaintStatus, string> = {
  open: "Open",
  investigating: "Investigasi",
  solved: "Solved",
  closed: "Closed",
};

const statusColors: Record<ComplaintStatus, string> = {
  open: "bg-red-100 text-red-800",
  investigating: "bg-amber-100 text-amber-800",
  solved: "bg-emerald-100 text-emerald-800",
  closed: "bg-gray-100 text-gray-600",
};

export default function ComplaintsPage() {
  const byStatus: Record<ComplaintStatus, Complaint[]> = {
    open: complaints.filter((c) => c.status === "open"),
    investigating: complaints.filter((c) => c.status === "investigating"),
    solved: complaints.filter((c) => c.status === "solved"),
    closed: complaints.filter((c) => c.status === "closed"),
  };

  return (
    <div className="p-4 lg:p-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {(Object.keys(byStatus) as Array<ComplaintStatus>).map((status) => (
          <div key={status} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">{statusLabels[status]}</h3>
              <Badge variant="outline">{byStatus[status].length}</Badge>
            </div>
            {byStatus[status].map((complaint) => (
              <Card key={complaint.id} className="border-border/60 shadow-sm">
                <CardHeader className="p-4 pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-sm font-medium">
                      {complaint.customerName}
                    </CardTitle>
                    <Badge className={statusColors[complaint.status]}>
                      {statusLabels[complaint.status]}
                    </Badge>
                  </div>
                  <Badge variant="secondary" className="w-fit text-[10px]">
                    {categoryLabels[complaint.category]}
                  </Badge>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="text-sm text-muted-foreground">
                    {complaint.description}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Order: {complaint.orderId} · {formatDateTime(complaint.createdAt)}
                  </p>
                  <div className="mt-3 space-y-2 border-t pt-3">
                    <p className="text-xs font-medium">Aktivitas:</p>
                    {complaint.activities.map((a) => (
                      <div key={a.id} className="text-xs text-muted-foreground">
                        <span className="font-medium text-foreground">{a.action}</span>
                        <br />
                        {a.by} · {formatDateTime(a.at)}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
            {byStatus[status].length === 0 && (
              <p className="py-8 text-center text-xs text-muted-foreground">
                Tidak ada komplain
              </p>
            )}
          </div>
        ))}
      </div>
      {complaints.length === 0 && (
        <div className="flex flex-col items-center py-16 text-muted-foreground">
          <MessageSquareWarning className="mb-2 h-8 w-8" />
          <p>Belum ada komplain</p>
        </div>
      )}
    </div>
  );
}
