import { useEffect, useMemo, useState } from "react";
import API from "../api";

export default function Home() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/api/stocks/top10")
      .then((res) => setStocks(res.data))
      .catch(() => setError("Failed to load stocks"))
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    if (!stocks.length) return { gainers: 0, losers: 0, totalVol: 0 };

    const gainers = stocks.filter((s) => Number(s.change_percent) >= 0).length;
    const losers = stocks.length - gainers;
    const totalVol = stocks.reduce((sum, s) => sum + (Number(s.volume) || 0), 0);

    return { gainers, losers, totalVol };
  }, [stocks]);

  return (
    <div className="container">
      <div className="topbar">
        <div className="brand">
          <div className="logo">RT</div>
          <div>
            <h1>RealTicker</h1>
            <p>Top stocks dashboard (mock data)</p>
          </div>
        </div>
        <div className="badge">Backend: 127.0.0.1:8000</div>
      </div>

      <div className="grid">
        <div className="panel">
          <div className="panelHeader">
            <div>
              <h2>Top 10 Stocks</h2>
              <span>Click a row to view details + AI analysis</span>
            </div>
            <span className="pill">{loading ? "Loading…" : `${stocks.length} loaded`}</span>
          </div>

          <div className="tableWrap">
            {error ? (
              <div className="panelBody">
                <p>{error}</p>
              </div>
            ) : (
              <table className="stockTable">
                <thead>
                  <tr>
                    <th>Ticker</th>
                    <th>Company</th>
                    <th>Price</th>
                    <th>Change</th>
                    <th>Volume</th>
                  </tr>
                </thead>
                <tbody>
                  {stocks.map((s) => {
                    const change = Number(s.change_percent);
                    const pillClass = change >= 0 ? "pill pillPos" : "pill pillNeg";
                    const sign = change >= 0 ? "+" : "";
                    return (
                      <tr
                        key={s.ticker}
                        className="stockRow"
                        onClick={() => (window.location.href = `/stock/${s.ticker}`)}
                      >
                        <td className="ticker">{s.ticker}</td>
                        <td>{s.company}</td>
                        <td>${Number(s.price).toFixed(2)}</td>
                        <td>
                          <span className={pillClass}>{sign}{change.toFixed(2)}%</span>
                        </td>
                        <td>{Number(s.volume).toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="panel">
          <div className="panelHeader">
            <div>
              <h2>Quick Stats</h2>
              <span>Summary of the loaded list</span>
            </div>
          </div>

          <div className="kpis">
            <div className="kpi">
              <div className="label">Gainers</div>
              <div className="value">{stats.gainers}</div>
              <div className="sub">change ≥ 0%</div>
            </div>
            <div className="kpi">
              <div className="label">Losers</div>
              <div className="value">{stats.losers}</div>
              <div className="sub">change &lt; 0%</div>
            </div>
            <div className="kpi" style={{ gridColumn: "1 / -1" }}>
              <div className="label">Total Volume</div>
              <div className="value">{stats.totalVol.toLocaleString()}</div>
              <div className="sub">across the displayed stocks</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}




