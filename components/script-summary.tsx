"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, MessageSquare, Target, CreditCard } from "lucide-react"

interface ScriptData {
  topic: string
  tone: string
  audience: string
  duration: number
  targetWords: number
  creditsUsed: number
  keyPoints: string[]
}

interface ScriptSummaryProps {
  scriptData: ScriptData
  onGenerate: () => void
  onConfirm: () => void
  showConfirmation: boolean
}

export function ScriptSummary({ scriptData, onGenerate, onConfirm, showConfirmation }: ScriptSummaryProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-center">Resumo do Seu Script</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4">
            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <h3 className="font-medium">Tópico do Vídeo</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{scriptData.topic}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Target className="w-5 h-5 text-green-500 mt-0.5" />
              <div>
                <h3 className="font-medium">Tom</h3>
                <Badge variant="secondary" className="capitalize">
                  {scriptData.tone}
                </Badge>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-purple-500 mt-0.5" />
              <div>
                <h3 className="font-medium">Público-Alvo</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{scriptData.audience}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-orange-500 mt-0.5" />
              <div>
                <h3 className="font-medium">Duração</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {scriptData.duration} segundos (~{scriptData.targetWords} palavras)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-red-500 mt-0.5" />
              <div>
                <h3 className="font-medium">Key Points</h3>
                <div className="space-y-1 mt-1">
                  {scriptData.keyPoints &&
                    Array.isArray(scriptData.keyPoints) &&
                    scriptData.keyPoints.map((point, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {index + 1}
                        </Badge>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{point}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-500" />
                <span className="font-medium">Script Cost</span>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{scriptData.creditsUsed}</div>
                <div className="text-sm text-gray-500">credits</div>
              </div>
            </div>
          </div>

          {!showConfirmation ? (
            <Button onClick={onGenerate} className="w-full" size="lg">
              Generate Script ({scriptData.creditsUsed} credits)
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  Are you sure you want to generate this script? {scriptData.creditsUsed} credits will be deducted from
                  your account.
                </p>
              </div>
              <div className="flex gap-3">
                <Button onClick={onConfirm} className="flex-1" size="lg">
                  Yes, Generate Script
                </Button>
                <Button variant="outline" onClick={() => window.location.reload()} className="flex-1" size="lg">
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
