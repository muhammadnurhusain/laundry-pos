"use client";

import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Order, OrderStatus } from "@/lib/types";
import { statusLabels, workflowColumns } from "@/lib/data/dummy";
import { formatCurrency, formatRelative } from "@/lib/format";
import { ORDER_STATUS_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

function OrderCard({ order, isDragging }: { order: Order; isDragging?: boolean }) {
  return (
    <Card
      className={cn(
        "cursor-grab border-border/60 shadow-sm active:cursor-grabbing",
        isDragging && "opacity-50 ring-2 ring-primary"
      )}
    >
      <CardContent className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{order.customerName}</p>
            <p className="text-xs text-muted-foreground">{order.invoiceNumber}</p>
          </div>
          <GripVertical className="h-4 w-4 shrink-0 text-muted-foreground/50" />
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          <Badge variant="secondary" className="text-[10px] capitalize">
            {order.serviceType}
          </Badge>
          {order.express && (
            <Badge className="gap-0.5 bg-amber-500/15 text-[10px] text-amber-700">
              <Zap className="h-2.5 w-2.5" /> Express
            </Badge>
          )}
        </div>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="font-medium">{formatCurrency(order.totalPrice)}</span>
          <span className="text-muted-foreground">{formatRelative(order.createdAt)}</span>
        </div>
        {order.weight && (
          <p className="mt-1 text-[10px] text-muted-foreground">{order.weight} kg</p>
        )}
      </CardContent>
    </Card>
  );
}

function SortableOrderCard({ order }: { order: Order }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: order.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <OrderCard order={order} isDragging={isDragging} />
    </div>
  );
}

function KanbanColumn({
  status,
  orders,
}: {
  status: OrderStatus;
  orders: Order[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex w-[280px] shrink-0 flex-col rounded-xl bg-muted/40 transition-colors",
        isOver && "ring-2 ring-primary/40"
      )}
    >
      <div className="flex items-center justify-between p-3 pb-2">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-md px-2 py-0.5 text-xs font-medium",
              ORDER_STATUS_COLORS[status]
            )}
          >
            {statusLabels[status]}
          </span>
        </div>
        <Badge variant="outline" className="h-5 min-w-5 justify-center text-[10px]">
          {orders.length}
        </Badge>
      </div>
      <SortableContext items={orders.map((o) => o.id)} strategy={verticalListSortingStrategy}>
        <div className="flex max-h-[calc(100vh-220px)] flex-col gap-2 overflow-y-auto px-2 py-3">
          {orders.map((order) => (
            <SortableOrderCard key={order.id} order={order} />
          ))}
          {orders.length === 0 && (
            <p className="py-8 text-center text-xs text-muted-foreground">Kosong</p>
          )}
        </div>
      </SortableContext>
    </div>
  );
}

export function WorkflowBoard({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState(initialOrders);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor)
  );

  const getOrdersByStatus = (status: OrderStatus) =>
    orders.filter((o) => o.status === status);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;

    const orderId = String(active.id);
    const overId = String(over.id);

    let newStatus: OrderStatus | null = null;
    if (workflowColumns.includes(overId as OrderStatus)) {
      newStatus = overId as OrderStatus;
    } else {
      const overOrder = orders.find((o) => o.id === overId);
      if (overOrder) newStatus = overOrder.status;
    }

    if (newStatus) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus! } : o))
      );
    }
  };

  const activeOrder = orders.find((o) => o.id === activeId);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-3 overflow-x-auto pb-4">
        {workflowColumns.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            orders={getOrdersByStatus(status)}
          />
        ))}
      </div>
      <DragOverlay>
        {activeOrder ? <OrderCard order={activeOrder} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
