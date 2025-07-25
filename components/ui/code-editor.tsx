"use client";

import { Textarea } from "@/components/ui/textarea";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language?: string;
  placeholder?: string;
}

export function CodeEditor({ value, onChange, language = "javascript", placeholder }: CodeEditorProps) {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="relative h-full">
      <Textarea
        value={value}
        onChange={handleChange}
        className="h-full resize-none font-mono text-sm bg-muted/30 border-muted leading-relaxed text-foreground"
        placeholder={placeholder}
        style={{
          fontSize: '14px',
          lineHeight: '1.5',
          tabSize: 2
        }}
      />
      
      {/* Line numbers could be added here */}
      <div className="absolute top-2 right-2 text-xs text-muted-foreground bg-background/50 px-2 py-1 rounded">
        {language}
      </div>
    </div>
  );
}
