import { useState } from "react";
import "./App.css";

export default function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [persona, setPersona] = useState("interviewer");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const evaluate = async () => {
    try {
      setLoading(true);
      setResult("");

      const res = await fetch("http://127.0.0.1:5000/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, answer, persona })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Server error");

      setResult(data.evaluation);
    } catch (err) {
      setResult("❌ " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="card">
        <h1>PersonaJudge</h1>
        <p className="subtitle">
          AI-powered expert answer evaluation system
        </p>

        <label>Choose Evaluator Persona</label>
        <select value={persona} onChange={(e) => setPersona(e.target.value)}>
          <option value="interviewer">Zoho Interviewer</option>
          <option value="engineer">Senior Engineer</option>
          <option value="tutor">AI Tutor</option>
        </select>

        <label>Interview Question</label>
        <input
          placeholder="Eg: What is Artificial Intelligence?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <label>Your Answer</label>
        <textarea
          rows={6}
          placeholder="Type your answer here..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <button onClick={evaluate} disabled={loading}>
          {loading ? "Evaluating..." : "Evaluate Answer"}
        </button>

        {result && (
          <div className="result-box">
            <div className="result-header">
              <h3>Evaluation Result</h3>
              <button className="close-btn" onClick={() => setResult("")}>×</button>
            </div>
            <pre>{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
