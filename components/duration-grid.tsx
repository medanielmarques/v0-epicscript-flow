"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Clock, FileText, Coins } from "lucide-react";

interface DurationOption {
  duration: number;
  words: number;
  credits: number;
  label: string;
}

const WORDS_PER_MINUTE = 160;
const TOTAL_CREDITS = (duration: number) => (duration <= 30 ? 1 : 2);
const DURATIONS = [5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60];

const DURATION_OPTIONS: DurationOption[] = DURATIONS.map((duration) => ({
  duration,
  words: duration * WORDS_PER_MINUTE,
  credits: TOTAL_CREDITS(duration),
  label: `${duration} minutes`,
}));

interface DurationGridProps {
  selected: number;
  onSelect: (duration: number, words: number, credits: number) => void;
}

export function DurationGrid({ selected, onSelect }: DurationGridProps) {
  return (
    <div className="space-y-3">
      <div className="bg-primary/10 p-2 rounded-lg">
        <div className="flex items-center gap-2 text-xs text-primary">
          <div className="h-1.5 w-1.5 bg-primary rounded-full" />
          <span className="font-medium">Based on ~160 words per minute</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {DURATION_OPTIONS.map((option) => (
          <Card
            key={option.duration}
            className={`cursor-pointer transition-all py-4 hover:shadow-md ${
              selected === option.duration
                ? "ring-2 ring-primary bg-primary/10"
                : "hover:bg-muted/50"
            }`}
            onClick={() =>
              onSelect(option.duration, option.words, option.credits)
            }
          >
            <CardContent className="p-2 text-center">
              <div className="space-y-2">
                <div className="flex items-center justify-center">
                  <Clock className="h-3 w-3 text-primary mr-1" />
                  <span className="font-semibold text-sm">{option.label}</span>
                </div>
                <div className="text-xs text-muted-foreground space-y-0.5">
                  <div className="flex items-center justify-center">
                    <FileText className="h-2.5 w-2.5 mr-1" />
                    <span>{option.words} words</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <Coins className="h-2.5 w-2.5 mr-1" />
                    <span>
                      {option.credits}{" "}
                      {option.credits > 1 ? "credits" : "credit"}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
