import { Users, Crown, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MembershipBadge } from "@/components/shared/membership-badge";
import { customers } from "@/lib/data/dummy";
import { SEGMENT_LABELS } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/format";
import type { CustomerSegment } from "@/lib/types";

const segments: CustomerSegment[] = ["new", "active", "loyal", "inactive"];

export default function CustomersPage() {
  const segmentCounts = segments.reduce(
    (acc, seg) => {
      acc[seg] = customers.filter((c) => c.segment === seg).length;
      return acc;
    },
    {} as Record<CustomerSegment, number>
  );

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {segments.map((seg) => (
          <Card key={seg} className="border-border/60 shadow-sm">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{SEGMENT_LABELS[seg]}</p>
              <p className="text-2xl font-bold">{segmentCounts[seg]}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="h-4 w-4" />
            Daftar Pelanggan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">Semua</TabsTrigger>
              {segments.map((seg) => (
                <TabsTrigger key={seg} value={seg}>
                  {SEGMENT_LABELS[seg]}
                </TabsTrigger>
              ))}
            </TabsList>
            {["all", ...segments].map((tab) => (
              <TabsContent key={tab} value={tab}>
                <div className="overflow-x-auto rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nama</TableHead>
                        <TableHead>WhatsApp</TableHead>
                        <TableHead>Membership</TableHead>
                        <TableHead>Transaksi</TableHead>
                        <TableHead>LTV</TableHead>
                        <TableHead>Frekuensi</TableHead>
                        <TableHead>Segment</TableHead>
                        <TableHead>Terakhir Order</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {customers
                        .filter((c) => tab === "all" || c.segment === tab)
                        .map((customer) => (
                          <TableRow key={customer.id}>
                            <TableCell className="font-medium">
                              {customer.name}
                              {customer.membership === "Platinum" && (
                                <Crown className="ml-1 inline h-3 w-3 text-violet-600" />
                              )}
                            </TableCell>
                            <TableCell>{customer.phone}</TableCell>
                            <TableCell>
                              <MembershipBadge tier={customer.membership} />
                            </TableCell>
                            <TableCell>{customer.totalTransactions}x</TableCell>
                            <TableCell>{formatCurrency(customer.lifetimeValue)}</TableCell>
                            <TableCell>
                              <span className="flex items-center gap-1">
                                {customer.frequency}/bln
                                {customer.frequency >= 1.5 && (
                                  <TrendingUp className="h-3 w-3 text-emerald-600" />
                                )}
                              </span>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {SEGMENT_LABELS[customer.segment]}
                              </Badge>
                            </TableCell>
                            <TableCell>{formatDate(customer.lastOrderDate)}</TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
