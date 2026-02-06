import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

function StockDetail() {
  const { ticker } = useParams();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [aiLoading, setAiLoading] = useState(false);
  const [analysis, setAnalysis] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    API.get(`/api/stocks/${ticker}/history`)
      .then((res) => {
        setHistory(res.data.history || []);
      })
      .catch(() => {
        setError("Failed to load stock history");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [ticker]);

  const runAI = async () => {
    setAiLoading(true);
    setAnalysis("");

    try {
      const res = await API.get(`/api/ai/analyze/${ticker}`);
      setAnalysis(res.data.analysis || "No analysis returned.");
    } catch {
      setAnalysis("AI analysis failed.");
    } finally {
      setAiLoading(false);
    }
  };

  const latest = history.length ? history[history.length - 1] : "—";
  const first = history.length ? history[0] : "—";
  const change = history.length ? latest - first : 0;

  return (
    <div className="container">
      <div className="topbar">
        <div className="brand">
          <div className="logo">RT</div>
          <div>
            <h1>{ticker} Detail</h1>
            <p>History + AI insight</p>
          </div>
        </div>
        <a className="backLink" href="/">← Back</a>
      </div>

      <div className="detailGrid">
        <div className="panel">
          <div className="panelHeader">
            <h2>Price Snapshot</h2>
          </div>
          <div className="panelBody">
            {loading ? (
              <p>Loading history…</p>
            ) : error ? (
              <p>{error}</p>
            ) : (
              <>
                <p><strong>Start:</strong> ₹ {first}</p>
                <p><strong>Latest:</strong> ₹ {latest}</p>
                <p>
                  <strong>Change:</strong>{" "}
                  <span style={{ color: change >= 0 ? "#22c55e" : "#ef4444" }}>
                    {change >= 0 ? "+" : ""}
                    {change}
                  </span>
                </p>

                <ul className="miniList">
                  {history.map((p, i) => (
                    <li key={i}>₹ {p}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <div className="panel">
          <div className="panelHeader">
            <h2>AI Insight</h2>
          </div>
          <div className="panelBody">
            <button className="btn" onClick={runAI} disabled={aiLoading}>
              {aiLoading ? "Analyzing…" : "Analyze with AI"}
            </button>

            {analysis && (
              <div className="aiBox">
                <h3>Analysis</h3>
                <p>{analysis}</p>
                <div className="smallMuted">
                  Demo only — not financial advice.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StockDetail;

