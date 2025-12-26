"use client";

import { createContext, useContext, useState } from "react";

type VoiceState = "idle" | "listening" | "thinking" | "speaking";

interface VoiceContextType {
  state: VoiceState;
  transcript: string;
  aiMessage: string;
  startListening: () => void;
}

const VoiceContext = createContext<VoiceContextType | null>(null);

export function VoiceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<VoiceState>("idle");
  const [transcript, setTranscript] = useState("");
  const [aiMessage, setAiMessage] = useState("");

  async function startListening() {
    setState("listening");

    // 🎤 Fake user speech (STEP 1 MOCK)
    setTimeout(() => {
      const fakeUserSpeech = "Is photo ka price batao";
      setTranscript(fakeUserSpeech);
      setState("thinking");

      // 🧠 Fake AI thinking
      setTimeout(() => {
        const response =
          "Is artwork ke liye market price 3000 se 3500 ke beech sahi rahega.";
        setAiMessage(response);
        setState("speaking");

        // back to idle
        setTimeout(() => {
          setState("idle");
        }, 2500);
      }, 1500);
    }, 2000);
  }

  return (
    <VoiceContext.Provider
      value={{ state, transcript, aiMessage, startListening }}
    >
      {children}
    </VoiceContext.Provider>
  );
}

export function useVoice() {
  const ctx = useContext(VoiceContext);
  if (!ctx) throw new Error("useVoice must be inside VoiceProvider");
  return ctx;
}