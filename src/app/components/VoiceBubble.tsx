"use client";

import { useVoice } from "./VoiceProvider";

export default function VoiceBubble() {
  const { state, transcript, aiMessage } = useVoice();

  if (state === "idle") return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 120,
        right: 24,
        maxWidth: 320,
        padding: 16,
        borderRadius: 16,
        background: "#1f2937",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        zIndex: 100,
      }}
    >
      {state === "listening" && (
        <p style={{ color: "#9ca3af" }}>🎧 Sun rahi hoon...</p>
      )}

      {state === "thinking" && (
        <>
          <p style={{ fontSize: 12, color: "#9ca3af" }}>
            👤 You said:
          </p>
          <p>{transcript}</p>
          <p style={{ marginTop: 8, color: "#facc15" }}>
            🤔 Soch rahi hoon...
          </p>
        </>
      )}

      {state === "speaking" && (
        <>
          <strong style={{ color: "#a78bfa" }}>🧠 Kalakriti</strong>
          <p style={{ marginTop: 6 }}>{aiMessage}</p>
        </>
      )}
    </div>
  );
}