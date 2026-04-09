import { Mic, MicOff } from "lucide-react";

interface MicButtonProps {
  isListening: boolean;
  isEmergency: boolean;
  onClick: () => void;
}

export function MicButton({ isListening, isEmergency, onClick }: MicButtonProps) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Pulse rings when listening */}
      {isListening && (
        <>
          <div className={`absolute w-40 h-40 rounded-full animate-pulse-ring ${
            isEmergency ? "bg-emergency-red/30" : "bg-primary/20"
          }`} />
          <div className={`absolute w-40 h-40 rounded-full animate-pulse-ring-slow ${
            isEmergency ? "bg-emergency-red/20" : "bg-primary/10"
          }`} />
        </>
      )}

      <button
        onClick={onClick}
        className={`relative z-10 w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
          isEmergency
            ? "bg-emergency-red emergency-glow animate-emergency-flash"
            : isListening
            ? "bg-primary emergency-glow scale-110"
            : "bg-secondary hover:bg-primary/80 hover:scale-105"
        }`}
        aria-label={isListening ? "Stop listening" : "Start listening"}
      >
        {isListening ? (
          <MicOff className="w-12 h-12 text-primary-foreground" />
        ) : (
          <Mic className="w-12 h-12 text-foreground" />
        )}
      </button>
    </div>
  );
}
