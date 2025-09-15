"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Sparkles, FileText, Brain, Wand2 } from "lucide-react"

interface ScriptData {
  topic: string
  tone: string
  audience: string
  duration: number
  targetWords: number
  creditsUsed: number
  keyPoints: string[]
}

interface GeneratingScreenProps {
  scriptData: ScriptData
}

const GENERATION_STEPS = [
  { icon: Brain, text: "Analyzing your requirements...", duration: 800 },
  { icon: Sparkles, text: "Crafting the perfect hook...", duration: 1000 },
  { icon: FileText, text: "Structuring your content...", duration: 900 },
  { icon: Wand2, text: "Adding the finishing touches...", duration: 700 },
]

export function GeneratingScreen({ scriptData }: GeneratingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let stepTimer: NodeJS.Timeout
    let progressTimer: NodeJS.Timeout

    const runStep = (stepIndex: number) => {
      if (stepIndex >= GENERATION_STEPS.length) return

      setCurrentStep(stepIndex)

      // Animate progress for this step
      const stepProgress = (stepIndex / GENERATION_STEPS.length) * 100
      const nextStepProgress = ((stepIndex + 1) / GENERATION_STEPS.length) * 100

      let currentProgress = stepProgress
      progressTimer = setInterval(() => {
        currentProgress += 2
        if (currentProgress >= nextStepProgress) {
          currentProgress = nextStepProgress
          clearInterval(progressTimer)
        }
        setProgress(currentProgress)
      }, 50)

      stepTimer = setTimeout(() => {
        clearInterval(progressTimer)
        runStep(stepIndex + 1)
      }, GENERATION_STEPS[stepIndex].duration)
    }

    runStep(0)

    return () => {
      clearTimeout(stepTimer)
      clearInterval(progressTimer)
    }
  }, [])

  const CurrentIcon = GENERATION_STEPS[currentStep]?.icon || Brain

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 p-3 bg-blue-100 dark:bg-blue-900 rounded-full w-fit">
            <CurrentIcon className="h-8 w-8 text-blue-600 dark:text-blue-400 animate-pulse" />
          </div>
          <CardTitle className="text-xl">Generating Your Script</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {GENERATION_STEPS[currentStep]?.text || "Processing..."}
            </p>
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-gray-500 dark:text-gray-400">{Math.round(progress)}% complete</p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2">
            <h4 className="font-medium text-sm">Script Details:</h4>
            <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
              <p>
                <strong>Topic:</strong> {scriptData.topic}
              </p>
              <p>
                <strong>Tone:</strong> {scriptData.tone}
              </p>
              <p>
                <strong>Duration:</strong> {scriptData.duration} seconds
              </p>
              <p>
                <strong>Target Words:</strong> {scriptData.targetWords}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
