import { Users, Phone } from "lucide-react";
import { useEmergencyContacts } from "@/hooks/useEmergencyContacts";

interface ContactsAlertBannerProps {
  visible: boolean;
}

export function ContactsAlertBanner({ visible }: ContactsAlertBannerProps) {
  const { contacts } = useEmergencyContacts();

  if (!visible || contacts.length === 0) return null;

  return (
    <div className="w-full rounded-lg border border-primary/30 bg-primary/5 p-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-400">
      <div className="flex items-center gap-2 text-sm font-semibold text-primary">
        <Users className="w-4 h-4" />
        <span>Alerting {contacts.length} emergency contact{contacts.length > 1 ? "s" : ""}</span>
      </div>
      <div className="space-y-1">
        {contacts.map((c) => (
          <div key={c.id} className="flex items-center gap-2 text-xs text-muted-foreground pl-6">
            <Phone className="w-3 h-3" />
            <span className="font-medium text-foreground">{c.name}</span>
            <span>— {c.phone}</span>
            {c.relationship && <span className="italic">({c.relationship})</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
