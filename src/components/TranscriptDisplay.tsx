interface TranscriptDisplayProps {
  transcript: string;
  isListening: boolean;
}

export function TranscriptDisplay({ transcript, isListening }: TranscriptDisplayProps) {
  if (!isListening && !transcript) return null;

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="rounded-lg bg-secondary/50 border border-border p-4 min-h-[60px]">
        <p className="text-xs text-muted-foreground mb-1 font-medium uppercase tracking-wider">
          {isListening ? "Listening..." : "Heard"}
        </p>
        <p className="text-foreground text-sm leading-relaxed">
          {transcript || (
            <span className="text-muted-foreground italic">Speak now...</span>
          )}
        </p>
      </div>
    </div>
  );
}
