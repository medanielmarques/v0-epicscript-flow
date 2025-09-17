"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown, Edit2, Check, X } from "lucide-react";
import { QuickPicks } from "@/components/quick-picks";
import { DurationGrid } from "@/components/duration-grid";

interface ScriptData {
  topic: string;
  tone: string;
  audience: string;
  duration: number;
  targetWords: number;
  creditsUsed: number;
  keyPoints: string[];
  structure: {
    hook: string;
    outline: string[];
    payoff: string;
    conclusion: string;
  };
  generatedScript: string;
}

interface UserChoicesSidebarProps {
  scriptData: ScriptData;
  onUpdate: (data: Partial<ScriptData>) => void;
  mode: string;
}

export function UserChoicesSidebar({
  scriptData,
  onUpdate,
  mode,
}: UserChoicesSidebarProps) {
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [tempValues, setTempValues] = useState<any>({});

  const startEditing = (section: string, currentValue: any) => {
    setEditingSection(section);
    setTempValues({ [section]: currentValue });
  };

  const saveEdit = (section: string) => {
    onUpdate({ [section]: tempValues[section] });
    setEditingSection(null);
    setTempValues({});
  };

  const cancelEdit = () => {
    setEditingSection(null);
    setTempValues({});
  };

  const sections = [
    {
      id: "topic",
      title: "Video Topic",
      value: scriptData.topic,
      renderEdit: () => (
        <Textarea
          value={tempValues.topic || ""}
          onChange={(e) =>
            setTempValues({ ...tempValues, topic: e.target.value })
          }
          className="min-h-[80px]"
        />
      ),
    },
    {
      id: "tone",
      title: "Tone",
      value: scriptData.tone,
      renderEdit: () => (
        <QuickPicks
          options={[
            { label: "Formal", value: "formal" },
            { label: "Casual", value: "casual" },
            { label: "Storytelling", value: "storytelling" },
            { label: "Educational", value: "educational" },
          ]}
          selected={tempValues.tone || ""}
          onSelect={(tone) => setTempValues({ ...tempValues, tone })}
          showChat={true}
          onChatSubmit={(message) =>
            setTempValues({ ...tempValues, tone: message })
          }
          chatPlaceholder="Or describe your preferred tone..."
        />
      ),
    },
    {
      id: "audience",
      title: "Target Audience",
      value: scriptData.audience,
      renderEdit: () => (
        <Input
          value={tempValues.audience || ""}
          onChange={(e) =>
            setTempValues({ ...tempValues, audience: e.target.value })
          }
          placeholder="Who is your target audience?"
        />
      ),
    },
    {
      id: "duration",
      title: "Duration",
      value: `${scriptData.duration} minutes (${scriptData.targetWords} words, ${scriptData.creditsUsed} credits)`,
      renderEdit: () => (
        <DurationGrid
          selected={tempValues.duration || scriptData.duration}
          onSelect={(duration, words, credits) =>
            setTempValues({
              ...tempValues,
              duration,
              targetWords: words,
              creditsUsed: credits,
            })
          }
        />
      ),
    },
    {
      id: "keyPoints",
      title: "Key Points",
      value: scriptData.keyPoints,
      renderEdit: () => (
        <div className="space-y-2">
          {(tempValues.keyPoints || []).map((point: string, index: number) => (
            <div key={index} className="flex items-center gap-2">
              <Badge variant="secondary">{index + 1}</Badge>
              <Input
                value={point}
                onChange={(e) => {
                  const newPoints = [...(tempValues.keyPoints || [])];
                  newPoints[index] = e.target.value;
                  setTempValues({ ...tempValues, keyPoints: newPoints });
                }}
                className="flex-1"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  const newPoints = (tempValues.keyPoints || []).filter(
                    (_: any, i: number) => i !== index
                  );
                  setTempValues({ ...tempValues, keyPoints: newPoints });
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <div className="flex gap-2">
            <Input
              placeholder="Add new point..."
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  const input = e.target as HTMLInputElement;
                  if (input.value.trim()) {
                    setTempValues({
                      ...tempValues,
                      keyPoints: [
                        ...(tempValues.keyPoints || []),
                        input.value.trim(),
                      ],
                    });
                    input.value = "";
                  }
                }
              }}
            />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="h-full overflow-auto">
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-4">Your Choices</h3>

        <div className="space-y-1">
          {sections.map((section) => (
            <Card key={section.id} className="border border-border">
              <Collapsible>
                <CollapsibleTrigger asChild>
                  <CardHeader className="cursor-pointer hover:bg-muted/50 py-1.5 px-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xs font-medium">
                        {section.title}
                      </CardTitle>
                      <div className="flex items-center gap-1">
                        {editingSection !== section.id && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-5 w-5 p-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              startEditing(section.id, section.value);
                            }}
                          >
                            <Edit2 className="h-2.5 w-2.5" />
                          </Button>
                        )}
                        <ChevronDown className="h-2.5 w-2.5" />
                      </div>
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="pt-0 pb-3 px-3">
                    {editingSection === section.id ? (
                      <div className="space-y-3">
                        {section.renderEdit()}
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => saveEdit(section.id)}
                          >
                            <Check className="h-3 w-3 mr-1" />
                            Save
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={cancelEdit}
                          >
                            <X className="h-3 w-3 mr-1" />
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground">
                        {Array.isArray(section.value) ? (
                          <ul className="space-y-1">
                            {section.value.map((item, index) => (
                              <li
                                key={index}
                                className="flex items-center gap-2"
                              >
                                <Badge variant="secondary" className="text-xs">
                                  {index + 1}
                                </Badge>
                                {item}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="break-words">{section.value}</p>
                        )}
                      </div>
                    )}
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
