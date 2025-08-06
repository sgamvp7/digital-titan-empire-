import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Welcome to the Digital Titan Empire</h1>
      <p>Unleash the beast and watch your empire grow.</p>
      <Link href="/donate">
        <a
          style={{
            display: "inline-block",
            marginTop: "1rem",
            padding: "0.75rem 1.5rem",
            backgroundColor: "#0070f3",
            color: "white",
            borderRadius: "5px",
            textDecoration: "none",
          }}
        >
          Support the Empire (Donate)
        </a>
      </Link>
    </div>
  );
}
