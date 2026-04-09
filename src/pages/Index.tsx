import { useState, useCallback, useEffect } from "react";
import { Shield } from "lucide-react";
import { EmergencyContactsManager } from "@/components/EmergencyContactsManager";
import { MicButton } from "@/components/MicButton";
import { EmergencyCard } from "@/components/EmergencyCard";
import { ContactsAlertBanner } from "@/components/ContactsAlertBanner";
import { StatusBar } from "@/components/StatusBar";
import { TranscriptDisplay } from "@/components/TranscriptDisplay";
import { EmergencyQuickActions } from "@/components/EmergencyQuickActions";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import { detectEmergency, type EmergencyResult, type EmergencyType } from "@/lib/emergencyDetector";

const Index = () => {
  const [emergencyResult, setEmergencyResult] = useState<EmergencyResult | null>(null);
  const [location, setLocation] = useState<string | null>(null);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const { speak, stop: stopSpeaking } = useTextToSpeech();

  // Get location on mount
  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      (pos) => setLocation(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`),
      () => setLocation(null)
    );
  }, []);

  const handleSpeechResult = useCallback((text: string) => {
    const result = detectEmergency(text);
    if (result.confidence === "high") {
      setEmergencyResult(result);
      setShowQuickActions(false);
      speak(result.message, true);
    } else if (result.confidence === "low") {
      setShowQuickActions(true);
      setEmergencyResult(null);
      speak("Do you need police, ambulance, or fire service?");
    }
  }, [speak]);

  const { isListening, transcript, startListening, stopListening, error } = useSpeechRecognition(handleSpeechResult);

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      stopSpeaking();
      setEmergencyResult(null);
      setShowQuickActions(false);
      startListening();
    }
  };

  const handleQuickSelect = (type: EmergencyType) => {
    if (!type) return;
    const messages: Record<string, EmergencyResult> = {
      medical: { type: "medical", confidence: "high", number: "108", label: "Ambulance", message: "Emergency detected. Calling ambulance now. Stay calm, help is on the way." },
      fire: { type: "fire", confidence: "high", number: "101", label: "Fire Service", message: "Fire emergency detected. Calling fire service now. Please evacuate immediately." },
      police: { type: "police", confidence: "high", number: "100", label: "Police", message: "Danger detected. Contacting police immediately. Please stay safe." },
    };
    setEmergencyResult(messages[type]);
    setShowQuickActions(false);
    stopListening();
    speak(messages[type].message, true);
  };

  const isEmergency = emergencyResult?.confidence === "high";

  return (
    <div className="min-h-screen flex flex-col items-center justify-between py-8 px-4 relative overflow-hidden">
      {/* Background emergency effect */}
      {isEmergency && (
        <div className="fixed inset-0 bg-emergency-red/5 animate-emergency-flash pointer-events-none z-0" />
      )}

      {/* Header */}
      <div className="text-center space-y-2 z-10">
        <div className="flex items-center justify-center gap-2">
          <Shield className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-bold text-foreground tracking-tight">
            Emergency Voice AI
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Tap the mic and speak. I'll detect emergencies instantly.
        </p>
        <div className="mt-2">
          <EmergencyContactsManager />
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8 z-10 w-full max-w-lg">
        <MicButton
          isListening={isListening}
          isEmergency={isEmergency}
          onClick={handleMicClick}
        />

        <TranscriptDisplay transcript={transcript} isListening={isListening} />

        {error && (
          <p className="text-sm text-destructive text-center">{error}</p>
        )}

        <EmergencyQuickActions
          visible={showQuickActions}
          onSelect={handleQuickSelect}
        />

        {emergencyResult && emergencyResult.type && (
          <>
            <EmergencyCard result={emergencyResult} location={location} />
            <ContactsAlertBanner visible={true} />
          </>
        )}
      </div>

      {/* Footer status */}
      <div className="z-10 w-full">
        <StatusBar isListening={isListening} hasLocation={!!location} />
      </div>
    </div>
  );
};

export default Index;
