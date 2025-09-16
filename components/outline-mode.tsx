"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

interface ScriptData {
  topic: string;
  tone: string;
  audience: string;
  duration: number;
  targetWords: number;
  creditsUsed: number;
  keyPoints: string[];
  objective: string;
}

interface OutlineModeProps {
  initialOutline: string;
  scriptData: ScriptData;
  onComplete: (finalOutline: string) => void;
}

export function OutlineMode({
  initialOutline,
  scriptData,
  onComplete,
}: OutlineModeProps) {
  const [outline, setOutline] = useState(initialOutline);
  const [chatMessages, setChatMessages] = useState([
    {
      type: "assistant" as const,
      content:
        "Here's your outline! Review it and make any changes you'd like. You can edit directly in the editor or ask me to make specific adjustments.",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    setChatMessages((prev) => [
      ...prev,
      { type: "user" as const, content: inputMessage },
      {
        type: "assistant" as const,
        content:
          "I'll help you adjust the outline. What specific changes would you like me to make?",
      },
    ]);
    setInputMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Section */}
      <div className="w-1/2 border-r border-border bg-card flex flex-col">
        <div className="p-4 border-b border-border">
          <h2 className="text-lg font-semibold">Outline Assistant</h2>
          <p className="text-sm text-muted-foreground">
            Review and refine your outline
          </p>
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-4">
          {chatMessages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  message.type === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-center space-x-2 bg-muted rounded-full px-4 py-2">
            <input
              type="text"
              placeholder="Ask for outline adjustments..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 bg-transparent border-none outline-none text-sm"
            />
            <Button
              size="sm"
              onClick={handleSendMessage}
              className="rounded-full h-8 w-8 p-0"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </Button>
          </div>
        </div>
      </div>

      {/* Outline Editor */}
      <div className="w-1/2 bg-card flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Script Outline</h2>
              <div className="flex items-center space-x-2 mt-1">
                <Badge variant="secondary">{scriptData.duration} min</Badge>
                <Badge variant="secondary">
                  {scriptData.targetWords} words
                </Badge>
                <Badge variant="secondary">{scriptData.tone}</Badge>
              </div>
            </div>
            <Button onClick={() => onComplete(outline)}>
              Generate Full Script
            </Button>
          </div>
        </div>

        <div className="flex-1 p-4">
          <Textarea
            value={outline}
            onChange={(e) => setOutline(e.target.value)}
            className="w-full h-full resize-none border-none focus:ring-0 text-sm leading-relaxed"
            placeholder="Your outline will appear here..."
          />
        </div>
      </div>
    </>
  );
}
