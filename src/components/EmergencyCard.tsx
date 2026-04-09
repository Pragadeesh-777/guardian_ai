import { Phone, Flame, Shield, Heart, MapPin, Users } from "lucide-react";
import type { EmergencyResult } from "@/lib/emergencyDetector";

interface EmergencyCardProps {
  result: EmergencyResult;
  location: string | null;
}

const icons = {
  medical: Heart,
  fire: Flame,
  police: Shield,
};

const colors = {
  medical: "border-emergency-red/50 bg-emergency-red/10",
  fire: "border-emergency-orange/50 bg-emergency-orange/10",
  police: "border-emergency-blue/50 bg-emergency-blue/10",
};

const iconColors = {
  medical: "text-emergency-red",
  fire: "text-emergency-orange",
  police: "text-emergency-blue",
};

const glows = {
  medical: "medical-glow",
  fire: "fire-glow",
  police: "police-glow",
};

export function EmergencyCard({ result, location }: EmergencyCardProps) {
  if (!result.type) return null;

  const Icon = icons[result.type];
  const color = colors[result.type];
  const iconColor = iconColors[result.type];
  const glow = glows[result.type];

  return (
    <div className={`rounded-xl border-2 p-6 space-y-4 ${color} ${glow} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
      <div className="flex items-center gap-3">
        <div className={`p-3 rounded-full bg-card ${iconColor}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">{result.label}</h3>
          <p className="text-sm text-muted-foreground">Emergency #{result.number}</p>
        </div>
      </div>

      <p className="text-foreground font-medium">{result.message}</p>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="w-4 h-4" />
          <span>Calling {result.number}...</span>
        </div>
        {location && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>Location shared: {location}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="w-4 h-4" />
          <span>Alerting emergency contacts...</span>
        </div>
      </div>
    </div>
  );
}
