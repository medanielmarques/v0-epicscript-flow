"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, MessageSquare, Target, CreditCard } from "lucide-react";

interface ScriptData {
  topic: string;
  tone: string;
  audience: string;
  duration: number;
  targetWords: number;
  creditsUsed: number;
}

interface ScriptSummaryProps {
  scriptData: ScriptData;
  onGenerate: () => void;
  onConfirm: () => void;
  showConfirmation: boolean;
}

export function ScriptSummary({
  scriptData,
  onGenerate,
  onConfirm,
  showConfirmation,
}: ScriptSummaryProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Options Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4">
            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <h3 className="font-medium">Video Topic</h3>
                <p className="text-sm text-muted-foreground">
                  {scriptData.topic}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Target className="w-5 h-5 text-chart-2 mt-0.5" />
              <div>
                <h3 className="font-medium">Tone</h3>
                <Badge variant="secondary" className="capitalize">
                  {scriptData.tone}
                </Badge>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-chart-3 mt-0.5" />
              <div>
                <h3 className="font-medium">Audience</h3>
                <p className="text-sm text-muted-foreground">
                  {scriptData.audience}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-chart-1 mt-0.5" />
              <div>
                <h3 className="font-medium">Duration</h3>
                <p className="text-sm text-muted-foreground">
                  {scriptData.duration} minutes (~{scriptData.targetWords}{" "}
                  words)
                </p>
              </div>
            </div>
          </div>

          {!showConfirmation ? (
            <Button onClick={onGenerate} className="w-full" size="lg">
              Generate Outline ({scriptData.creditsUsed} credits)
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-chart-3/20 rounded-lg border border-chart-3/30">
                <p className="text-sm text-chart-3">
                  Do you want proceed with the outline generation?
                </p>
              </div>
              <div className="flex gap-3">
                <Button onClick={onConfirm} className="flex-1" size="lg">
                  Yes, generate outline
                </Button>
                <Button
                  variant="outline"
                  onClick={() => window.location.reload()}
                  className="flex-1"
                  size="lg"
                >
                  No, go back to guided chat
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
