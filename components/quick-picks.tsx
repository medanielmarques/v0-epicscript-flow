"use client"

import { Button } from "@/components/ui/button"

interface QuickPickOption {
  label: string
  value: string
}

interface QuickPicksProps {
  options: QuickPickOption[]
  selected: string
  onSelect: (value: string) => void
}

export function QuickPicks({ options, selected, onSelect }: QuickPicksProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option.value}
          variant={selected === option.value ? "default" : "outline"}
          onClick={() => onSelect(option.value)}
          className="transition-all"
        >
          {option.label}
        </Button>
      ))}
    </div>
  )
}
