"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DurationGrid } from "@/components/duration-grid";
import { QuickPicks } from "@/components/quick-picks";
import { Mic, ArrowUp } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface Message {
  id: string;
  type: "bot" | "user";
  content: string;
  timestamp: Date;
}

interface ConversationalChatProps {
  onComplete: (data: any) => void;
  onProgressUpdate: (progress: number) => void;
}

interface FormData {
  topic: string;
  tone: string;
  audience: string;
  objective: string;
  duration: number;
  targetWords: number;
  creditsUsed: number;
  customQuestions: { question: string; answer: string }[];
}

const generateCustomQuestions = (topic: string) => {
  // Simulate AI-generated questions based on topic
  const questions = [
    `What specific problem or challenge in the One Piece world are you planning to address in your script, and how do you think this issue affects the characters or the overall storyline that viewers should understand?`,
    `Who would benefit most from watching your One Piece content - are you targeting longtime fans who know every detail, newcomers just starting their journey, or perhaps viewers who dropped off at some point and want to get back into the series?`,
    `What makes your approach to discussing One Piece unique compared to other content creators - do you have a particular analytical style, focus on specific themes, or bring a fresh perspective that sets your content apart from the rest?`,
    `What specific action do you want viewers to take after watching your video - should they subscribe for more One Piece content, check out a particular arc, engage in discussion about theories, or perhaps start reading the manga if they haven't already?`,
  ];
  return questions.slice(0, 4); // Always 4 questions
};

const CHAT_FLOW = [
  {
    id: "topic",
    botMessage:
      "Hi! I'll help you create an amazing script. To start, tell me: what is your video about?",
    progress: 10,
    inputType: "description",
  },
  {
    id: "customQuestions",
    botMessage:
      "Great! I have some specific questions about your video. Let's go through them:",
    progress: 50,
    inputType: "customQuestions",
  },
  {
    id: "duration",
    botMessage: "Perfect! Now let's choose the duration for your video:",
    progress: 70,
    inputType: "duration",
  },
  {
    id: "audience",
    botMessage: "Great! Who is your target audience?",
    progress: 85,
    inputType: "audienceQuickPicks",
  },
  {
    id: "tone",
    botMessage: "Perfect! What tone do you want to use in your video?",
    progress: 95,
    inputType: "quickpicks",
    options: [
      { label: "Formal", value: "formal" },
      { label: "Casual", value: "casual" },
      { label: "Storytelling", value: "storytelling" },
    ],
  },
  {
    id: "objective",
    botMessage: "Finally, what's the main objective of your video?",
    progress: 100,
    inputType: "objectiveQuickPicks",
  },
];

export function ConversationalChat({
  onComplete,
  onProgressUpdate,
}: ConversationalChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    topic: "",
    tone: "",
    audience: "",
    objective: "",
    duration: 0,
    targetWords: 0,
    creditsUsed: 0,
    customQuestions: [],
  });
  const [inputValue, setInputValue] = useState("");
  const [customQuestions, setCustomQuestions] = useState<string[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showAllQuestionsMode, setShowAllQuestionsMode] = useState(false);
  const [allQuestionsText, setAllQuestionsText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 0) {
      addBotMessage(CHAT_FLOW[0].botMessage);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addBotMessage = (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type: "bot",
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const addUserMessage = (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleResponse = (value: any, displayValue?: string) => {
    const currentStepData = CHAT_FLOW[currentStep];

    addUserMessage(displayValue || value.toString());

    if (currentStepData.id === "topic") {
      const questions = generateCustomQuestions(value);
      setCustomQuestions(questions);
      setFormData((prev) => ({ ...prev, [currentStepData.id]: value }));
    } else {
      setFormData((prev) => ({ ...prev, [currentStepData.id]: value }));
    }

    onProgressUpdate(currentStepData.progress);

    setTimeout(() => {
      if (currentStep < CHAT_FLOW.length - 1) {
        const nextStep = currentStep + 1;
        setCurrentStep(nextStep);
        addBotMessage(CHAT_FLOW[nextStep].botMessage);
      } else {
        addBotMessage("Perfect! Here's a summary of your choices:");
        setTimeout(() => {
          const scriptData = {
            ...formData,
            [currentStepData.id]: value,
          };
          onComplete(scriptData);
        }, 1000);
      }
    }, 500);

    setInputValue("");
  };

  const handleCustomQuestionResponse = (answer: string) => {
    const currentQuestion = customQuestions[currentQuestionIndex];
    addUserMessage(answer);

    const updatedQuestions = [...formData.customQuestions];
    updatedQuestions[currentQuestionIndex] = {
      question: currentQuestion,
      answer,
    };
    setFormData((prev) => ({ ...prev, customQuestions: updatedQuestions }));

    if (currentQuestionIndex < customQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setTimeout(() => {
        addBotMessage(customQuestions[currentQuestionIndex + 1]);
      }, 500);
    } else {
      // All questions answered, move to next step
      setTimeout(() => {
        const nextStep = currentStep + 1;
        setCurrentStep(nextStep);
        addBotMessage(CHAT_FLOW[nextStep].botMessage);
        onProgressUpdate(CHAT_FLOW[nextStep].progress);
      }, 500);
    }
    setInputValue("");
  };

  const handleAllQuestionsResponse = () => {
    const answers = allQuestionsText.split("\n").filter((line) => line.trim());
    const questionsWithAnswers = customQuestions.map((question, index) => ({
      question,
      answer: answers[index] || "",
    }));

    addUserMessage(`Answered all questions:\n${allQuestionsText}`);
    setFormData((prev) => ({ ...prev, customQuestions: questionsWithAnswers }));

    setTimeout(() => {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      addBotMessage(CHAT_FLOW[nextStep].botMessage);
      onProgressUpdate(CHAT_FLOW[nextStep].progress);
    }, 500);

    setAllQuestionsText("");
    setShowAllQuestionsMode(false);
  };

  const currentStepData = CHAT_FLOW[currentStep];
  const isComplete = currentStep >= CHAT_FLOW.length;

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${
              message.type === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.type === "user"
                  ? "bg-primary text-primary-foreground ml-auto"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.content}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {!isComplete && (
        <div className="p-4">
          {currentStepData.inputType === "description" && (
            <div className="relative">
              <Input
                name="topic"
                placeholder="Describe your video topic..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="h-14 px-6 rounded-full border-input/40 bg-secondary"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && inputValue.trim()) {
                    e.preventDefault();
                    handleResponse(inputValue);
                  }
                }}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 rounded-full hover:bg-muted"
                >
                  <Mic className="h-4 w-4 text-muted-foreground" />
                </Button>
                <Button
                  onClick={() => handleResponse(inputValue)}
                  disabled={!inputValue.trim()}
                  size="sm"
                  className="h-8 w-8 p-0 rounded-full"
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {currentStepData.inputType === "customQuestions" && (
            <div className="space-y-4">
              {!showAllQuestionsMode ? (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-muted-foreground">
                      Question {currentQuestionIndex + 1} of{" "}
                      {customQuestions.length}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowAllQuestionsMode(true)}
                    >
                      Answer all at once
                    </Button>
                  </div>
                  <Progress
                    value={
                      ((currentQuestionIndex + 1) / customQuestions.length) *
                      100
                    }
                    className="mb-4"
                  />
                  <Card>
                    <CardContent className="p-4">
                      <p className="font-medium mb-3">
                        {customQuestions[currentQuestionIndex]}
                      </p>
                      <div className="space-y-3">
                        <Textarea
                          placeholder="Type your answer..."
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          className="min-h-[80px]"
                          onKeyDown={(e) => {
                            if (
                              e.key === "Enter" &&
                              !e.shiftKey &&
                              inputValue.trim()
                            ) {
                              e.preventDefault();
                              handleCustomQuestionResponse(inputValue);
                            }
                          }}
                        />
                        <Button
                          onClick={() =>
                            handleCustomQuestionResponse(inputValue)
                          }
                          disabled={!inputValue.trim()}
                          className="w-full"
                        >
                          {currentQuestionIndex === customQuestions.length - 1
                            ? "Submit"
                            : "Next Question"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-medium">Answer All Questions</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowAllQuestionsMode(false)}
                    >
                      Back to guided
                    </Button>
                  </div>
                  <Progress value={100} className="mb-4" />
                  <Card>
                    <CardContent className="p-4">
                      <div className="space-y-4">
                        <div className="space-y-4">
                          {customQuestions.map((question, index) => (
                            <>
                              <p
                                key={index}
                                className="text-sm text-muted-foreground"
                              >
                                {index + 1}. {question}
                              </p>
                              {index !== 3 && <Separator />}
                            </>
                          ))}
                        </div>
                        <Textarea
                          placeholder="Answer each question on a new line..."
                          value={allQuestionsText}
                          onChange={(e) => setAllQuestionsText(e.target.value)}
                          className="min-h-[120px]"
                        />
                        <Button
                          onClick={handleAllQuestionsResponse}
                          disabled={!allQuestionsText.trim()}
                          className="w-full"
                        >
                          Submit All Answers
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
          )}

          {currentStepData.inputType === "audienceQuickPicks" && (
            <QuickPicks
              options={[
                { label: "Beginners", value: "beginners" },
                { label: "Professionals", value: "professionals" },
                { label: "Students", value: "students" },
                { label: "General Public", value: "general" },
                { label: "Experts", value: "experts" },
              ]}
              selected=""
              onSelect={(value) => {
                const option = [
                  { label: "Beginners", value: "beginners" },
                  { label: "Professionals", value: "professionals" },
                  { label: "Students", value: "students" },
                  { label: "General Public", value: "general" },
                  { label: "Experts", value: "experts" },
                ].find((opt) => opt.value === value);
                handleResponse(value, option?.label);
              }}
              showChat={true}
              onChatSubmit={(message) => handleResponse(message)}
              chatPlaceholder="Or describe your target audience..."
            />
          )}

          {currentStepData.inputType === "objectiveQuickPicks" && (
            <QuickPicks
              options={[
                { label: "Inform", value: "inform" },
                { label: "Inspire", value: "inspire" },
                { label: "Sell", value: "sell" },
                { label: "Entertain", value: "entertain" },
              ]}
              selected=""
              onSelect={(value) => {
                const option = [
                  { label: "Inform", value: "inform" },
                  { label: "Inspire", value: "inspire" },
                  { label: "Sell", value: "sell" },
                  { label: "Entertain", value: "entertain" },
                ].find((opt) => opt.value === value);
                handleResponse(value, option?.label);
              }}
              showChat={true}
              onChatSubmit={(message) => handleResponse(message)}
              chatPlaceholder="Or describe your video's main objective..."
            />
          )}

          {currentStepData.inputType === "textarea" && (
            <div className="space-y-3">
              <Textarea
                placeholder="Type your answer..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="min-h-[80px]"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && inputValue.trim()) {
                    e.preventDefault();
                    handleResponse(inputValue);
                  }
                }}
              />
              <Button
                onClick={() => handleResponse(inputValue)}
                disabled={!inputValue.trim()}
                className="w-full"
              >
                Send
              </Button>
            </div>
          )}

          {currentStepData.inputType === "quickpicks" && (
            <QuickPicks
              options={currentStepData.options || []}
              selected=""
              onSelect={(value) => {
                const option = currentStepData.options?.find(
                  (opt) => opt.value === value
                );
                handleResponse(value, option?.label);
              }}
              showChat={true}
              onChatSubmit={(message) => handleResponse(message)}
              chatPlaceholder="Or type your preferred tone..."
            />
          )}

          {currentStepData.inputType === "input" && (
            <div className="relative">
              <Input
                placeholder="Ask something..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="pr-20 h-10 rounded-full border-border focus:border-primary"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && inputValue.trim()) {
                    e.preventDefault();
                    handleResponse(inputValue);
                  }
                }}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 rounded-full hover:bg-muted"
                >
                  <Mic className="h-4 w-4 text-muted-foreground" />
                </Button>
                <Button
                  onClick={() => handleResponse(inputValue)}
                  disabled={!inputValue.trim()}
                  size="sm"
                  className="h-8 w-8 p-0 rounded-full"
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {currentStepData.inputType === "duration" && (
            <DurationGrid
              selected={0}
              onSelect={(duration, words, credits) => {
                setFormData((prev) => ({
                  ...prev,
                  duration,
                  targetWords: words,
                  creditsUsed: credits,
                }));
                handleResponse(
                  duration,
                  `${duration} minutes (${words} words, ${credits} credits)`
                );
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
