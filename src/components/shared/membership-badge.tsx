import { Badge } from "@/components/ui/badge";
import type { MembershipTier } from "@/lib/types";
import { MEMBERSHIP_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Crown } from "lucide-react";

export function MembershipBadge({ tier }: { tier: MembershipTier }) {
  return (
    <Badge className={cn("gap-1 font-medium", MEMBERSHIP_COLORS[tier])} variant="secondary">
      {tier === "Platinum" && <Crown className="h-3 w-3" />}
      {tier}
    </Badge>
  );
}
