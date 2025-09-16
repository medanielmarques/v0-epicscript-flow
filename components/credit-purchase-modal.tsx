"use client";

import type React from "react";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Coins, Star, Zap, Crown } from "lucide-react";

interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
  bonus?: number;
  popular?: boolean;
  icon: React.ReactNode;
}

const CREDIT_PACKAGES: CreditPackage[] = [
  {
    id: "starter",
    name: "Starter Pack",
    credits: 10,
    price: 9.99,
    icon: <Coins className="h-5 w-5" />,
  },
  {
    id: "popular",
    name: "Popular Pack",
    credits: 50,
    price: 39.99,
    bonus: 10,
    popular: true,
    icon: <Star className="h-5 w-5" />,
  },
  {
    id: "pro",
    name: "Pro Pack",
    credits: 100,
    price: 69.99,
    bonus: 25,
    icon: <Zap className="h-5 w-5" />,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    credits: 500,
    price: 299.99,
    bonus: 150,
    icon: <Crown className="h-5 w-5" />,
  },
];

interface CreditPurchaseModalProps {
  children: React.ReactNode;
  onPurchase: (credits: number) => void;
}

export function CreditPurchaseModal({
  children,
  onPurchase,
}: CreditPurchaseModalProps) {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePurchase = async (pkg: CreditPackage) => {
    setIsProcessing(true);
    setSelectedPackage(pkg.id);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const totalCredits = pkg.credits + (pkg.bonus || 0);
    onPurchase(totalCredits);

    setIsProcessing(false);
    setSelectedPackage(null);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <Coins className="h-6 w-6 text-chart-5" />
            Purchase Credits
          </DialogTitle>
          <DialogDescription>
            Choose a credit package to continue generating amazing scripts
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {CREDIT_PACKAGES.map((pkg) => (
            <Card
              key={pkg.id}
              className={`relative cursor-pointer transition-all hover:shadow-lg ${
                pkg.popular ? "ring-2 ring-primary bg-primary/10" : ""
              }`}
              onClick={() => !isProcessing && handlePurchase(pkg)}
            >
              {pkg.popular && (
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary">
                  Most Popular
                </Badge>
              )}
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-3">{pkg.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{pkg.name}</h3>
                <div className="space-y-2 mb-4">
                  <div className="text-2xl font-bold">{pkg.credits}</div>
                  {pkg.bonus && (
                    <div className="text-sm text-chart-2">
                      +{pkg.bonus} bonus credits
                    </div>
                  )}
                  <div className="text-sm text-muted-foreground">
                    Total: {pkg.credits + (pkg.bonus || 0)} credits
                  </div>
                </div>
                <div className="text-xl font-bold mb-4">${pkg.price}</div>
                <Button
                  className="w-full"
                  disabled={isProcessing}
                  variant={pkg.popular ? "default" : "outline"}
                >
                  {isProcessing && selectedPackage === pkg.id
                    ? "Processing..."
                    : "Purchase"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <h4 className="font-semibold mb-2">Credit Usage Guide</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium">Short Scripts (30s-2min):</span>
              <p className="text-muted-foreground">1-4 credits</p>
            </div>
            <div>
              <span className="font-medium">Medium Scripts (3-10min):</span>
              <p className="text-muted-foreground">6-20 credits</p>
            </div>
            <div>
              <span className="font-medium">Long Scripts (15-20min):</span>
              <p className="text-muted-foreground">30-40 credits</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
