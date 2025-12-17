import { useEffect, useState } from "react";

function Dashboard({ onLogout }) {
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const submitFeedback = async () => {
    if (!feedback) {
      setMessage("Please enter feedback");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // token used
        },
        body: JSON.stringify({ feedback }),
      });

      const data = await res.json();
      setMessage(data.message);
      setFeedback("");
    } catch (err) {
      setMessage("Failed to send feedback");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1> Dashboard</h1>

      <p>
         <b>AI Insight:</b>
      </p>
      <p>
        Users are generally positive, but multiple feedback entries suggest
        improving onboarding clarity and dashboard usability.
      </p>

      <hr />

      <h3>Submit Feedback</h3>
      <textarea
        rows="4"
        cols="50"
        placeholder="Write your feedback here..."
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />

      <br />
      <br />

      <button onClick={submitFeedback}>Send Feedback</button>

      {message && <p style={{ color: "green", marginTop: 10 }}>{message}</p>}

      <hr />

      <button onClick={onLogout} style={{ marginTop: 20, background: "#eee" }}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
