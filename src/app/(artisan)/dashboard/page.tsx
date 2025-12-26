export default function ArtisanDashboard() {
  return (
    <div style={{ padding: 32 }}>
      <h1>Artisan Dashboard</h1>
      <p style={{ color: "#9ca3af" }}>
        KalaKriti AI aapki madad ke liye tayaar hai.
      </p>

      <div
        style={{
          marginTop: 40,
          padding: 24,
          borderRadius: 16,
          background: "#1a1a25",
        }}
      >
        <p>🎤 Kuch bol ke dekhiye:</p>
        <ul>
          <li>“Ek naya artwork upload karna hai”</li>
          <li>“Is photo ka price batao”</li>
          <li>“Ispe ek post banao”</li>
        </ul>
      </div>
    </div>
  );
}