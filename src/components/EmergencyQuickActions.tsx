import { Phone, Flame, Shield, Heart } from "lucide-react";

interface QuickActionProps {
  onSelect: (type: "medical" | "fire" | "police") => void;
  visible: boolean;
}

export function EmergencyQuickActions({ onSelect, visible }: QuickActionProps) {
  if (!visible) return null;

  const actions = [
    { type: "police" as const, icon: Shield, label: "Police", number: "100", color: "bg-emergency-blue/20 border-emergency-blue/40 hover:bg-emergency-blue/30" },
    { type: "fire" as const, icon: Flame, label: "Fire", number: "101", color: "bg-emergency-orange/20 border-emergency-orange/40 hover:bg-emergency-orange/30" },
    { type: "medical" as const, icon: Heart, label: "Ambulance", number: "108", color: "bg-emergency-red/20 border-emergency-red/40 hover:bg-emergency-red/30" },
  ];

  return (
    <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <p className="text-center text-sm text-muted-foreground font-medium">
        Which service do you need?
      </p>
      <div className="flex gap-3 justify-center">
        {actions.map(({ type, icon: Icon, label, number, color }) => (
          <button
            key={type}
            onClick={() => onSelect(type)}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${color}`}
          >
            <Icon className="w-6 h-6 text-foreground" />
            <span className="text-xs font-semibold text-foreground">{label}</span>
            <span className="text-xs text-muted-foreground">{number}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
