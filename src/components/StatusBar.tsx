import { Shield, Wifi, MapPin } from "lucide-react";

interface StatusBarProps {
  isListening: boolean;
  hasLocation: boolean;
}

export function StatusBar({ isListening, hasLocation }: StatusBarProps) {
  return (
    <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
      <div className="flex items-center gap-1.5">
        <div className={`w-2 h-2 rounded-full ${isListening ? "bg-success animate-pulse" : "bg-muted-foreground/30"}`} />
        <span>{isListening ? "Listening" : "Standby"}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <MapPin className="w-3 h-3" />
        <span>{hasLocation ? "Location active" : "No location"}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Shield className="w-3 h-3" />
        <span>Protected</span>
      </div>
    </div>
  );
}
