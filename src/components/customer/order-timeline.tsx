import { Check } from "lucide-react";
import type { OrderTimelineEvent, OrderStatus } from "@/lib/types";
import { customerStatusLabels } from "@/lib/data/dummy";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

const allStatuses: OrderStatus[] = [
  "new",
  "waiting_wash",
  "washing",
  "drying",
  "ironing",
  "packing",
  "ready",
  "delivery",
  "completed",
];

export function OrderTimeline({
  timeline,
  currentStatus,
}: {
  timeline: OrderTimelineEvent[];
  currentStatus: OrderStatus;
}) {
  const currentIndex = allStatuses.indexOf(currentStatus);
  const completedIds = new Set(timeline.map((t) => t.status));

  return (
    <div className="space-y-0">
      {allStatuses.map((status, index) => {
        const event = timeline.find((t) => t.status === status);
        const isDone = completedIds.has(status) || index <= currentIndex;
        const isCurrent = status === currentStatus;

        return (
          <div key={status} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-medium transition-colors",
                  isDone
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-muted bg-muted text-muted-foreground",
                  isCurrent && "ring-4 ring-primary/20"
                )}
              >
                {isDone ? <Check className="h-4 w-4" /> : index + 1}
              </div>
              {index < allStatuses.length - 1 && (
                <div
                  className={cn(
                    "my-1 w-0.5 flex-1 min-h-[24px]",
                    isDone ? "bg-primary" : "bg-muted"
                  )}
                />
              )}
            </div>
            <div className="pb-6 pt-1">
              <p
                className={cn(
                  "text-sm font-medium",
                  isCurrent && "text-primary",
                  !isDone && "text-muted-foreground"
                )}
              >
                {customerStatusLabels[status]}
              </p>
              {event && (
                <p className="text-xs text-muted-foreground">
                  {formatDateTime(event.timestamp)}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
