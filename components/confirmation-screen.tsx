"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Sparkles, Clock, FileText, Coins, Users } from "lucide-react"

interface ConfirmationScreenProps {
  scriptData: any
  onConfirm: () => void
  onBack: () => void
}

export function ConfirmationScreen({ scriptData, onConfirm, onBack }: ConfirmationScreenProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="p-0">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Edit
            </Button>
            <Badge
              variant="secondary"
              className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
            >
              Ready to Generate
            </Badge>
          </div>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-blue-600" />
            Confirm Your Script Generation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Script Summary */}
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg space-y-3">
            <h3 className="font-semibold text-lg">Script Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Topic:</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 ml-6">{scriptData.topic}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Audience:</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 ml-6">{scriptData.audience}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <Badge variant="outline">{scriptData.tone}</Badge>
              <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                <Clock className="h-4 w-4" />
                {scriptData.duration}s video
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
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
          <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Coins className="h-5 w-5 text-blue-600" />
                <span className="font-semibold text-blue-900 dark:text-blue-100">Credit Cost</span>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{scriptData.creditsUsed}</div>
                <div className="text-sm text-blue-600 dark:text-blue-400">credits</div>
              </div>
            </div>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-2">
              This will generate a complete script with structured sections including hook, outline, payoff, and
              conclusion.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={onBack} className="flex-1 bg-transparent">
              Make Changes
            </Button>
            <Button onClick={onConfirm} className="flex-1 bg-blue-600 hover:bg-blue-700">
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
                <div className="h-2 w-2 bg-green-500 rounded-full" />
                <span className="font-medium">Structured Script</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 ml-4">
                Complete script with hook, outline, payoff, and conclusion sections
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full" />
                <span className="font-medium">Editable Content</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 ml-4">
                Full editing capabilities to refine and customize your script
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full" />
                <span className="font-medium">Export Options</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 ml-4">Download as text file or copy to clipboard</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full" />
                <span className="font-medium">Word Count Tracking</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 ml-4">Real-time word count and duration estimates</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
