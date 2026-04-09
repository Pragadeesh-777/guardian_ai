export type EmergencyType = "medical" | "fire" | "police" | null;

export interface EmergencyResult {
  type: EmergencyType;
  confidence: "high" | "low" | "none";
  number: string;
  label: string;
  message: string;
}

const MEDICAL_KEYWORDS = ["ambulance", "hospital", "heart attack", "bleeding", "unconscious", "choking", "seizure", "breathing", "injury", "hurt", "pain", "medical", "doctor", "108"];
const FIRE_KEYWORDS = ["fire", "burning", "smoke", "flames", "explosion", "101"];
const POLICE_KEYWORDS = ["police", "robbery", "theft", "attack", "intruder", "weapon", "gun", "knife", "assault", "stalker", "kidnap", "100", "murder", "shot"];
const GENERAL_EMERGENCY = ["help", "danger", "emergency", "save me", "save us", "sos", "someone help"];

export function detectEmergency(text: string): EmergencyResult {
  const lower = text.toLowerCase().trim();

  const medicalScore = MEDICAL_KEYWORDS.filter(k => lower.includes(k)).length;
  const fireScore = FIRE_KEYWORDS.filter(k => lower.includes(k)).length;
  const policeScore = POLICE_KEYWORDS.filter(k => lower.includes(k)).length;
  const generalScore = GENERAL_EMERGENCY.filter(k => lower.includes(k)).length;

  if (medicalScore === 0 && fireScore === 0 && policeScore === 0 && generalScore === 0) {
    return { type: null, confidence: "none", number: "", label: "", message: "" };
  }

  // If only general keywords, low confidence — ask for clarification
  if (medicalScore === 0 && fireScore === 0 && policeScore === 0 && generalScore > 0) {
    return {
      type: null,
      confidence: "low",
      number: "",
      label: "Emergency",
      message: "Emergency keywords detected. Do you need police, ambulance, or fire service?",
    };
  }

  const scores = [
    { type: "medical" as const, score: medicalScore, number: "108", label: "Ambulance" },
    { type: "fire" as const, score: fireScore, number: "101", label: "Fire Service" },
    { type: "police" as const, score: policeScore, number: "100", label: "Police" },
  ];

  const best = scores.sort((a, b) => b.score - a.score)[0];

  const messages: Record<string, string> = {
    medical: "Emergency detected. Calling ambulance now. Stay calm, help is on the way.",
    fire: "Fire emergency detected. Calling fire service now. Please evacuate immediately.",
    police: "Danger detected. Contacting police immediately. Please stay safe.",
  };

  return {
    type: best.type,
    confidence: "high",
    number: best.number,
    label: best.label,
    message: messages[best.type],
  };
}
