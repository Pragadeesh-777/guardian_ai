import { useState } from "react";
import { Users, Plus, Trash2, Phone, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { useEmergencyContacts, type EmergencyContact } from "@/hooks/useEmergencyContacts";

export function EmergencyContactsManager() {
  const { contacts, addContact, removeContact } = useEmergencyContacts();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [relationship, setRelationship] = useState("");

  const handleAdd = () => {
    const trimmed = { name: name.trim(), phone: phone.trim(), relationship: relationship.trim() };
    if (!trimmed.name || !trimmed.phone) return;
    addContact(trimmed);
    setName("");
    setPhone("");
    setRelationship("");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Users className="w-4 h-4" />
          Contacts{contacts.length > 0 && ` (${contacts.length})`}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Emergency Contacts
          </DialogTitle>
          <DialogDescription>
            These contacts will be notified during an emergency.
          </DialogDescription>
        </DialogHeader>

        {/* Add form */}
        <div className="space-y-3 border rounded-lg p-3 bg-muted/30">
          <p className="text-sm font-medium flex items-center gap-1.5">
            <UserPlus className="w-4 h-4" /> Add Contact
          </p>
          <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} />
          <Input placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} type="tel" />
          <Input placeholder="Relationship (optional)" value={relationship} onChange={(e) => setRelationship(e.target.value)} maxLength={50} />
          <Button onClick={handleAdd} size="sm" className="w-full gap-1.5" disabled={!name.trim() || !phone.trim()}>
            <Plus className="w-4 h-4" /> Add Contact
          </Button>
        </div>

        {/* Contact list */}
        {contacts.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No emergency contacts yet. Add someone above.
          </p>
        ) : (
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {contacts.map((c) => (
              <ContactRow key={c.id} contact={c} onRemove={removeContact} />
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ContactRow({ contact, onRemove }: { contact: EmergencyContact; onRemove: (id: string) => void }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border p-3">
      <div className="min-w-0">
        <p className="text-sm font-medium truncate">{contact.name}</p>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <Phone className="w-3 h-3" /> {contact.phone}
          {contact.relationship && <span className="ml-1">· {contact.relationship}</span>}
        </p>
      </div>
      <Button variant="ghost" size="icon" className="shrink-0 text-destructive hover:text-destructive" onClick={() => onRemove(contact.id)}>
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}
