"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Coins, Plus, Zap } from "lucide-react";

interface CreditDisplayProps {
  currentCredits: number;
  onPurchaseCredits?: () => void;
}

export function CreditDisplay({
  currentCredits,
  onPurchaseCredits,
}: CreditDisplayProps) {
  const getCreditStatus = () => {
    if (currentCredits >= 50) return { color: "green", status: "Excellent" };
    if (currentCredits >= 20) return { color: "blue", status: "Good" };
    if (currentCredits >= 5) return { color: "yellow", status: "Low" };
    return { color: "red", status: "Critical" };
  };

  const creditStatus = getCreditStatus();

  return (
    <Card className="w-full">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Coins className="h-5 w-5 text-chart-5" />
              <span className="font-semibold text-lg">{currentCredits}</span>
              <span className="text-sm text-muted-foreground">credits</span>
            </div>
            <Badge
              variant="outline"
              className={`${
                creditStatus.color === "green"
                  ? "border-chart-2 text-chart-2"
                  : creditStatus.color === "blue"
                  ? "border-primary text-primary"
                  : creditStatus.color === "yellow"
                  ? "border-chart-4 text-chart-4"
                  : "border-destructive text-destructive"
              }`}
            >
              {creditStatus.status}
            </Badge>
          </div>
          {onPurchaseCredits && (
            <Button variant="outline" size="sm" onClick={onPurchaseCredits}>
              <Plus className="h-4 w-4 mr-2" />
              Buy Credits
            </Button>
          )}
        </div>
        {currentCredits < 5 && (
          <div className="mt-3 p-3 bg-destructive/10 rounded-lg">
            <div className="flex items-center gap-2 text-destructive">
              <Zap className="h-4 w-4" />
              <span className="text-sm font-medium">Low credits warning</span>
            </div>
            <p className="text-xs text-destructive/80 mt-1">
              You're running low on credits. Consider purchasing more to
              continue generating scripts.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
