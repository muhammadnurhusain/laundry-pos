"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { financialRecords } from "@/lib/data/dummy";
import { formatCurrency, formatDate } from "@/lib/format";

const monthlyData = [
  { month: "Jan", income: 42000000, expense: 28000000 },
  { month: "Feb", income: 38500000, expense: 26500000 },
  { month: "Mar", income: 45200000, expense: 29000000 },
  { month: "Apr", income: 41800000, expense: 27500000 },
  { month: "Mei", income: 48750000, expense: 30200000 },
  { month: "Jun", income: 12500000, expense: 8500000 },
];

const typeLabels = {
  income: "Pendapatan",
  expense: "Pengeluaran",
  salary: "Gaji",
  supplies: "Bahan",
};

const typeColors = {
  income: "bg-emerald-100 text-emerald-800",
  expense: "bg-red-100 text-red-800",
  salary: "bg-blue-100 text-blue-800",
  supplies: "bg-amber-100 text-amber-800",
};

export default function FinancePage() {
  const totalIncome = financialRecords
    .filter((r) => r.type === "income")
    .reduce((s, r) => s + r.amount, 0);
  const totalExpense = financialRecords
    .filter((r) => r.type !== "income")
    .reduce((s, r) => s + r.amount, 0);

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Pendapatan (periode)</p>
            <p className="text-2xl font-bold text-emerald-600">
              {formatCurrency(totalIncome)}
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Pengeluaran (periode)</p>
            <p className="text-2xl font-bold text-red-600">
              {formatCurrency(totalExpense)}
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Laba Bersih</p>
            <p className="text-2xl font-bold">
              {formatCurrency(totalIncome - totalExpense)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Laba Rugi 6 Bulan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(v) => `${(v / 1000000).toFixed(0)}jt`} />
                <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                <Area
                  type="monotone"
                  dataKey="income"
                  stackId="1"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.3}
                  name="Pendapatan"
                />
                <Area
                  type="monotone"
                  dataKey="expense"
                  stackId="2"
                  stroke="#ef4444"
                  fill="#ef4444"
                  fillOpacity={0.3}
                  name="Pengeluaran"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Transaksi Keuangan</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">Semua</TabsTrigger>
              <TabsTrigger value="harian">Harian</TabsTrigger>
              <TabsTrigger value="mingguan">Mingguan</TabsTrigger>
              <TabsTrigger value="bulanan">Bulanan</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <div className="overflow-x-auto rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Tipe</TableHead>
                      <TableHead>Deskripsi</TableHead>
                      <TableHead>Kategori</TableHead>
                      <TableHead className="text-right">Jumlah</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {financialRecords.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell>{formatDate(record.date)}</TableCell>
                        <TableCell>
                          <Badge className={typeColors[record.type]}>
                            {typeLabels[record.type]}
                          </Badge>
                        </TableCell>
                        <TableCell>{record.description}</TableCell>
                        <TableCell>{record.category}</TableCell>
                        <TableCell
                          className={`text-right font-medium ${
                            record.type === "income"
                              ? "text-emerald-600"
                              : "text-red-600"
                          }`}
                        >
                          {record.type === "income" ? "+" : "-"}
                          {formatCurrency(record.amount)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
            <TabsContent value="harian">
              <p className="py-8 text-center text-sm text-muted-foreground">
                Laporan harian — data dummy periode Juni 2026
              </p>
            </TabsContent>
            <TabsContent value="mingguan">
              <p className="py-8 text-center text-sm text-muted-foreground">
                Laporan mingguan — data dummy
              </p>
            </TabsContent>
            <TabsContent value="bulanan">
              <p className="py-8 text-center text-sm text-muted-foreground">
                Laporan bulanan — data dummy
              </p>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
