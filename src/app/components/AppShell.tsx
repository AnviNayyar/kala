"use client";

import Header from "./Header";
import VoiceOrb from "./VoiceOrb";
import { VoiceProvider } from "./VoiceProvider";
import VoiceBubble from "./VoiceBubble";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <VoiceProvider>
      <div style={{ minHeight: "100vh", position: "relative" }}>
        <Header />
        <main style={{ paddingBottom: 140 }}>{children}</main>
        <VoiceBubble />
        <VoiceOrb />
      </div>
    </VoiceProvider>
  );
}