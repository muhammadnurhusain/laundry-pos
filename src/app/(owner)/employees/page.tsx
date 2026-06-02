import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { employees, branches } from "@/lib/data/dummy";
import type { EmployeeRole } from "@/lib/types";

const roleLabels: Record<EmployeeRole, string> = {
  kasir: "Kasir",
  operator: "Operator",
  kurir: "Kurir",
  owner: "Owner",
};

const roleColors: Record<EmployeeRole, string> = {
  kasir: "bg-blue-100 text-blue-800",
  operator: "bg-emerald-100 text-emerald-800",
  kurir: "bg-orange-100 text-orange-800",
  owner: "bg-violet-100 text-violet-800",
};

export default function EmployeesPage() {
  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {employees.map((emp) => {
          const branch = branches.find((b) => b.id === emp.branchId);
          const initials = emp.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2);

          return (
            <Card key={emp.id} className="border-border/60 shadow-sm">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-base">{emp.name}</CardTitle>
                  <div className="mt-1 flex gap-2">
                    <Badge className={roleColors[emp.role]}>{roleLabels[emp.role]}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{branch?.name}</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-muted-foreground">Produktivitas</span>
                    <span className="font-medium">{emp.productivity}%</span>
                  </div>
                  <Progress value={emp.productivity} className="h-2" />
                </div>
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-lg bg-muted/50 p-2">
                    <p className="text-lg font-bold">{emp.ordersProcessed}</p>
                    <p className="text-[10px] text-muted-foreground">Order Diproses</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-2">
                    <p className="text-lg font-bold">{emp.hoursWorked}j</p>
                    <p className="text-[10px] text-muted-foreground">Jam Kerja</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
