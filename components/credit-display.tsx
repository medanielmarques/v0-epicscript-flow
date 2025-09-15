"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Coins, Plus, Zap } from "lucide-react"

interface CreditDisplayProps {
  currentCredits: number
  onPurchaseCredits?: () => void
}

export function CreditDisplay({ currentCredits, onPurchaseCredits }: CreditDisplayProps) {
  const getCreditStatus = () => {
    if (currentCredits >= 50) return { color: "green", status: "Excellent" }
    if (currentCredits >= 20) return { color: "blue", status: "Good" }
    if (currentCredits >= 5) return { color: "yellow", status: "Low" }
    return { color: "red", status: "Critical" }
  }

  const creditStatus = getCreditStatus()

  return (
    <Card className="w-full">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Coins className="h-5 w-5 text-yellow-600" />
              <span className="font-semibold text-lg">{currentCredits}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">credits</span>
            </div>
            <Badge
              variant="outline"
              className={`${
                creditStatus.color === "green"
                  ? "border-green-500 text-green-700 dark:text-green-400"
                  : creditStatus.color === "blue"
                    ? "border-blue-500 text-blue-700 dark:text-blue-400"
                    : creditStatus.color === "yellow"
                      ? "border-yellow-500 text-yellow-700 dark:text-yellow-400"
                      : "border-red-500 text-red-700 dark:text-red-400"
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
          <div className="mt-3 p-3 bg-red-50 dark:bg-red-950 rounded-lg">
            <div className="flex items-center gap-2 text-red-700 dark:text-red-300">
              <Zap className="h-4 w-4" />
              <span className="text-sm font-medium">Low credits warning</span>
            </div>
            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
              You're running low on credits. Consider purchasing more to continue generating scripts.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
