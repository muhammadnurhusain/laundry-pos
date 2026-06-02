import { WorkflowBoard } from "@/components/workflow/workflow-board";
import { orders } from "@/lib/data/dummy";

export default function WorkflowPage() {
  const activeOrders = orders.filter((o) => o.status !== "completed");

  return (
    <div className="p-4 lg:p-6">
      <WorkflowBoard initialOrders={activeOrders} />
    </div>
  );
}
