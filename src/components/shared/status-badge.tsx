import { Badge } from "@/components/ui/badge";
import type { OrderStatus } from "@/lib/types";
import { statusLabels } from "@/lib/data/dummy";
import { ORDER_STATUS_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge className={cn("font-medium", ORDER_STATUS_COLORS[status])} variant="secondary">
      {statusLabels[status]}
    </Badge>
  );
}
