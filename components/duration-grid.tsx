"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Clock, FileText, Coins } from "lucide-react"

interface DurationOption {
  duration: number
  words: number
  credits: number
  label: string
}

const DURATION_OPTIONS: DurationOption[] = [
  { duration: 30, words: 80, credits: 1, label: "30 sec" },
  { duration: 60, words: 160, credits: 2, label: "1 min" },
  { duration: 90, words: 240, credits: 3, label: "1.5 min" },
  { duration: 120, words: 320, credits: 4, label: "2 min" },
  { duration: 180, words: 480, credits: 6, label: "3 min" },
  { duration: 300, words: 800, credits: 10, label: "5 min" },
  { duration: 600, words: 1600, credits: 20, label: "10 min" },
  { duration: 900, words: 2400, credits: 30, label: "15 min" },
  { duration: 1200, words: 3200, credits: 40, label: "20 min" },
]

interface DurationGridProps {
  selected: number
  onSelect: (duration: number, words: number, credits: number) => void
}

export function DurationGrid({ selected, onSelect }: DurationGridProps) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {DURATION_OPTIONS.map((option) => (
          <Card
            key={option.duration}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selected === option.duration
                ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-950"
                : "hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
            onClick={() => onSelect(option.duration, option.words, option.credits)}
          >
            <CardContent className="p-2 text-center">
              <div className="space-y-1">
                <div className="flex items-center justify-center">
                  <Clock className="h-3 w-3 text-blue-600 mr-1" />
                  <span className="font-semibold text-sm">{option.label}</span>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 space-y-0.5">
                  <div className="flex items-center justify-center">
                    <FileText className="h-2.5 w-2.5 mr-1" />
                    <span>~{option.words}w</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <Coins className="h-2.5 w-2.5 mr-1" />
                    <span>{option.credits}c</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-blue-50 dark:bg-blue-950 p-2 rounded-lg">
        <div className="flex items-center gap-2 text-xs text-blue-700 dark:text-blue-300">
          <div className="h-1.5 w-1.5 bg-blue-500 rounded-full" />
          <span className="font-medium">Based on ~160 words per minute</span>
        </div>
      </div>
    </div>
  )
}
