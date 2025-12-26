"use client";

import { useVoice } from "./VoiceProvider";

export default function VoiceOrb() {
  const { state, startListening } = useVoice();

  const colors: Record<string, string> = {
    idle: "#4f46e5",
    listening: "#22c55e",
    thinking: "#f59e0b",
    speaking: "#ec4899",
  };

  return (
    <div
      onClick={startListening}
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        width: 76,
        height: 76,
        borderRadius: "50%",
        background: colors[state],
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 28,
        cursor: "pointer",
        boxShadow: "0 0 30px rgba(0,0,0,0.4)",
        transition: "all 0.3s ease",
        zIndex: 100,
      }}
    >
      🎤
    </div>
  );
}