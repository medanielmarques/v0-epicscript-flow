"use client";

import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { ConversationalChat } from "@/components/conversational-chat";
import { WritingMode } from "@/components/writing-mode";
import { OutlineMode } from "@/components/outline-mode";
import { GeneratingScreen } from "@/components/generating-screen";
import { ScriptSummary } from "@/components/script-summary";
import { useToast } from "@/hooks/use-toast";

type AppMode =
  | "guided"
  | "summary"
  | "confirmation"
  | "generating"
  | "outline"
  | "writing";

interface ScriptData {
  topic: string;
  tone: string;
  audience: string;
  duration: number;
  targetWords: number;
  creditsUsed: number;
  keyPoints: string[];
  objective: string;
  customQuestions?: { question: string; answer: string }[];
  outline?: string;
  generatedScript?: string;
}

export default function EpicScriptApp() {
  const [mode, setMode] = useState<AppMode>("guided");
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [scriptData, setScriptData] = useState<ScriptData | null>(null);
  const [progress, setProgress] = useState(0);
  const [userCredits, setUserCredits] = useState(25);
  const { toast } = useToast();

  const handleGuidedComplete = (data: ScriptData) => {
    setScriptData(data);
    setMode("summary");
  };

  const handleGenerateOutline = () => {
    setMode("confirmation");
  };

  const handleConfirmGeneration = () => {
    if (!scriptData) return;

    setMode("generating");

    setTimeout(() => {
      const generatedOutline = generateOutline(scriptData);
      setScriptData((prev) =>
        prev ? { ...prev, outline: generatedOutline } : null
      );
      setUserCredits((prev) => prev - scriptData.creditsUsed);
      setCurrentStep(2);
      setMode("outline");
      toast({
        title: "Outline Generated!",
        description: `${scriptData.creditsUsed} credits used. ${
          userCredits - scriptData.creditsUsed
        } credits remaining.`,
      });
    }, 3000);
  };

  const handleOutlineComplete = (finalOutline: string) => {
    if (!scriptData) return;

    setScriptData((prev) => (prev ? { ...prev, outline: finalOutline } : null));
    setMode("generating");

    setTimeout(() => {
      const generatedScript = generateScript({
        ...scriptData,
        outline: finalOutline,
      });
      setScriptData((prev) => (prev ? { ...prev, generatedScript } : null));
      setCurrentStep(3);
      setMode("writing");
      toast({
        title: "Script Generated!",
        description: "Your complete script is ready for final editing.",
      });
    }, 2000);
  };

  const generateOutline = (data: ScriptData) => {
    const objectiveText = data.objective
      ? data.objective.toLowerCase()
      : "achieve your goals";

    return `<hook>
${
  data.tone === "storytelling" ? "Once upon a time..." : "Did you know that..."
} ${data.topic}
</hook>

<intro>
Welcome to today's video about ${data.topic}. This is perfect for ${
      data.audience
    } who want to ${objectiveText}.
</intro>

<main_points>
${
  data.keyPoints?.map((point) => `• ${point}`).join("\n") ||
  `• Key insight about ${data.topic}\n• Practical application\n• Common mistakes to avoid`
}
</main_points>

<conclusion>
That's everything you need to know about ${
      data.topic
    }. Ready to take action? Start implementing these tips today!
</conclusion>`;
  };

  const generateScript = (data: ScriptData) => {
    if (!data.outline) return "";

    // Convert outline to full script
    return data.outline
      .replace(/<hook>/g, "### Hook")
      .replace(/<\/hook>/g, "")
      .replace(/<intro>/g, "### Introduction")
      .replace(/<\/intro>/g, "")
      .replace(/<main_points>/g, "### Main Points")
      .replace(/<\/main_points>/g, "")
      .replace(/<conclusion>/g, "### Conclusion")
      .replace(/<\/conclusion>/g, "");
  };

  const handleBackToGuided = () => {
    setMode("guided");
    setCurrentStep(1);
    setProgress(0);
    setScriptData(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col h-screen">
        <StepHeader progress={progress} currentStep={currentStep} />

        <div className="flex-1 flex">
          {mode === "guided" && (
            <div className="flex-1 flex flex-col">
              {/* Chat Content */}
              <div className="flex-1">
                <ConversationalChat
                  onComplete={handleGuidedComplete}
                  onProgressUpdate={setProgress}
                />
              </div>
            </div>
          )}

          {(mode === "summary" || mode === "confirmation") && (
            <div className="flex-1 flex flex-col">
              <div className="flex-1 p-6 overflow-auto">
                {scriptData && (
                  <ScriptSummary
                    scriptData={scriptData}
                    onGenerate={handleGenerateOutline}
                    onConfirm={handleConfirmGeneration}
                    showConfirmation={mode === "confirmation"}
                  />
                )}
              </div>
            </div>
          )}

          {mode === "generating" && (
            <div className="flex-1 flex flex-col">
              <div className="flex-1 p-6 overflow-auto">
                {scriptData && <GeneratingScreen scriptData={scriptData} />}
              </div>
            </div>
          )}

          {mode === "outline" && (
            <div className="flex-1 flex">
              {scriptData && (
                <OutlineMode
                  initialOutline={scriptData.outline || ""}
                  scriptData={scriptData}
                  onComplete={handleOutlineComplete}
                />
              )}
            </div>
          )}

          {mode === "writing" && (
            <div className="flex-1 flex">
              {scriptData && (
                <WritingMode
                  initialScript={scriptData}
                  onBack={handleBackToGuided}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const STEPS = [
  { number: 1, label: "Guided" },
  { number: 2, label: "Outline" },
  { number: 3, label: "Writing" },
] as const;

const getStepStatus = (stepNumber: number, currentStep: number) => {
  if (currentStep === stepNumber) return "current";
  if (currentStep > stepNumber) return "completed";
  return "pending";
};

const getStepClasses = (status: "current" | "completed" | "pending") => {
  const baseClasses = "flex items-center space-x-2";

  switch (status) {
    case "current":
      return `${baseClasses} text-primary font-semibold`;
    case "completed":
      return `${baseClasses} text-chart-2`;
    default:
      return `${baseClasses} text-muted-foreground`;
  }
};

const getStepIconClasses = (status: "current" | "completed" | "pending") => {
  const baseClasses =
    "w-5 h-5 rounded-full flex items-center justify-center text-xs";

  switch (status) {
    case "current":
      return `${baseClasses} bg-primary/20 text-primary`;
    case "completed":
      return `${baseClasses} bg-chart-2/20 text-chart-2`;
    default:
      return `${baseClasses} bg-muted text-muted-foreground`;
  }
};

const StepItem = ({
  step,
  currentStep,
}: {
  step: (typeof STEPS)[number];
  currentStep: number;
}) => {
  const status = getStepStatus(step.number, currentStep);

  return (
    <div className={getStepClasses(status)}>
      <div className={getStepIconClasses(status)}>
        {status === "completed" ? "✓" : step.number}
      </div>
      <span className="text-xs">{step.label}</span>
    </div>
  );
};

const StepHeader = ({
  progress,
  currentStep,
}: {
  progress: number;
  currentStep: number;
}) => (
  <div className="px-6 py-4 border-b border-border/30 sticky top-0 bg-card">
    <div className="flex items-center justify-between">
      {/* Steps na esquerda */}
      <div className="flex items-center space-x-4">
        {STEPS.map((step) => (
          <StepItem key={step.number} step={step} currentStep={currentStep} />
        ))}
      </div>

      {/* Progress Section na direita */}
      <div className="flex items-center gap-4">
        {/* Progress Info */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-foreground">
              {progress}% Complete
            </span>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs text-muted-foreground">
                Step {currentStep} of {STEPS.length}
              </span>
            </div>
          </div>

          {/* Progress Bar Container */}
          <div className="flex items-center gap-2 w-44">
            <Progress value={progress} className="h-2 flex-1" />
          </div>
        </div>
      </div>
    </div>
  </div>
);
