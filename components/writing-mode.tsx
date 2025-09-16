"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Download, Copy, RotateCcw, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface WritingModeProps {
  initialScript: any;
  onBack: () => void;
}

export function WritingMode({ initialScript, onBack }: WritingModeProps) {
  const [script, setScript] = useState(initialScript.generatedScript);
  const [wordCount, setWordCount] = useState(
    countWords(initialScript.generatedScript)
  );
  const { toast } = useToast();

  function countWords(text: string): number {
    return text
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0).length;
  }

  const handleScriptChange = (value: string) => {
    setScript(value);
    setWordCount(countWords(value));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(script);
      toast({
        title: "Copied to clipboard",
        description: "Your script has been copied to the clipboard.",
      });
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try selecting and copying the text manually.",
        variant: "destructive",
      });
    }
  };

  const handleDownload = () => {
    const blob = new Blob([script], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `epic-script-${initialScript.topic
      .replace(/\s+/g, "-")
      .toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Script downloaded",
      description: "Your script has been saved to your downloads folder.",
    });
  };

  const handleReset = () => {
    setScript(initialScript.generatedScript);
    setWordCount(countWords(initialScript.generatedScript));
    toast({
      title: "Script reset",
      description:
        "Your script has been reset to the original generated version.",
    });
  };

  const handleRegenerate = () => {
    // Simulate regeneration with slight variations
    const variations = [
      "Here's a fresh take on your topic...",
      "Let me approach this from a different angle...",
      "Consider this alternative perspective...",
    ];
    const randomVariation =
      variations[Math.floor(Math.random() * variations.length)];
    const newScript = script.replace(
      /^<hook>[\s\S]*?<\/hook>/,
      `<hook>\n${randomVariation}\n</hook>`
    );
    setScript(newScript);
    setWordCount(countWords(newScript));

    toast({
      title: "Script regenerated",
      description: "A new version of your script has been generated.",
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="p-0">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Guided Mode
            </Button>
            <div className="flex items-center gap-4">
              <Badge variant="secondary">{initialScript.tone}</Badge>
              <Badge variant="outline">{initialScript.duration}s video</Badge>
              <Badge variant="outline">{wordCount} words</Badge>
            </div>
          </div>
          <CardTitle className="text-2xl">Edit Your Script</CardTitle>
        </CardHeader>
      </Card>

      {/* Script Editor */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Script Content</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleRegenerate}>
                <Wand2 className="h-4 w-4 mr-2" />
                Regenerate
              </Button>
              <Button variant="outline" size="sm" onClick={handleReset}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Textarea
            value={script}
            onChange={(e) => handleScriptChange(e.target.value)}
            className="min-h-[500px] font-mono text-sm leading-relaxed"
            placeholder="Your script content will appear here..."
          />

          <Separator className="my-4" />

          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              <span className="font-medium">Word count:</span> {wordCount} /{" "}
              {initialScript.targetWords} target
              <span className="ml-4 font-medium">Estimated duration:</span> ~
              {Math.round((wordCount / 160) * 60)}s
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleCopy}>
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
              <Button size="sm" onClick={handleDownload}>
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
