import { useState } from "react";

export default function Donate() {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  async function handleDonate(e) {
    e.preventDefault();
    if (!amount) {
      setMessage("Please enter a donation amount.");
      return;
    }
    const res = await fetch("/api/donate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    } else {
      setMessage("Something went wrong, try again.");
    }
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Support the Digital Titan Empire</h1>
      <form onSubmit={handleDonate}>
        <input
          type="number"
          min="1"
          placeholder="Enter amount in USD"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ padding: "0.5rem", width: "200px" }}
        />
        <button
          type="submit"
          style={{
            marginLeft: "1rem",
            padding: "0.5rem 1rem",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Donate
        </button>
      </form>
      {message && <p style={{ color: "red", marginTop: "1rem" }}>{message}</p>}
    </div>
  );
}
