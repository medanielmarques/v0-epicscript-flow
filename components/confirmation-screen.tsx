"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Sparkles,
  Clock,
  FileText,
  Coins,
  Users,
} from "lucide-react";

interface ConfirmationScreenProps {
  scriptData: any;
  onConfirm: () => void;
  onBack: () => void;
}

export function ConfirmationScreen({
  scriptData,
  onConfirm,
  onBack,
}: ConfirmationScreenProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="p-0">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Edit
            </Button>
            <Badge variant="secondary" className="bg-chart-4/20 text-chart-4">
              Ready to Generate
            </Badge>
          </div>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            Confirm Your Script Generation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Script Summary */}
          <div className="bg-muted/50 p-4 rounded-lg space-y-3">
            <h3 className="font-semibold text-lg">Script Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Topic:</span>
                </div>
                <p className="text-muted-foreground ml-6">{scriptData.topic}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Audience:</span>
                </div>
                <p className="text-muted-foreground ml-6">
                  {scriptData.audience}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <Badge variant="outline">{scriptData.tone}</Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {scriptData.duration}s video
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <FileText className="h-4 w-4" />~{scriptData.targetWords} words
              </div>
            </div>
          </div>

          {/* Key Points Preview */}
          <div>
            <h3 className="font-semibold mb-3">Key Points to Cover</h3>
            <div className="space-y-2">
              {scriptData.keyPoints.map((point: string, index: number) => (
                <div key={index} className="flex items-start gap-2">
                  <Badge variant="secondary" className="mt-0.5">
                    {index + 1}
                  </Badge>
                  <span className="text-sm">{point}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Credit Cost */}
          <div className="bg-primary/10 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Coins className="h-5 w-5 text-primary" />
                <span className="font-semibold text-primary">Credit Cost</span>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">
                  {scriptData.creditsUsed}
                </div>
                <div className="text-sm text-primary/80">credits</div>
              </div>
            </div>
            <p className="text-sm text-primary/90 mt-2">
              This will generate a complete script with structured sections
              including hook, outline, payoff, and conclusion.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={onBack}
              className="flex-1 bg-transparent"
            >
              Make Changes
            </Button>
            <Button onClick={onConfirm} className="flex-1 ">
              <Sparkles className="h-4 w-4 mr-2" />
              Generate Script ({scriptData.creditsUsed} credits)
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* What You'll Get */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">What You'll Get</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-chart-2 rounded-full" />
                <span className="font-medium">Structured Script</span>
              </div>
              <p className="text-muted-foreground ml-4">
                Complete script with hook, outline, payoff, and conclusion
                sections
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-chart-2 rounded-full" />
                <span className="font-medium">Editable Content</span>
              </div>
              <p className="text-muted-foreground ml-4">
                Full editing capabilities to refine and customize your script
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-chart-2 rounded-full" />
                <span className="font-medium">Export Options</span>
              </div>
              <p className="text-muted-foreground ml-4">
                Download as text file or copy to clipboard
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-chart-2 rounded-full" />
                <span className="font-medium">Word Count Tracking</span>
              </div>
              <p className="text-muted-foreground ml-4">
                Real-time word count and duration estimates
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
