import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Monitor,
  Smartphone,
  Cpu,
  Calendar,
  Ticket,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  RotateCcw,
} from "lucide-react";

const API_BASE = "https://athletics-superapp.onrender.com";

export default function App() {
  const [surface, setSurface] = useState("desktop"); // "desktop" | "mobile"
  const [division, setDivision] = useState("DI"); // "DI" | "DIII"
  const [mobileTab, setMobileTab] = useState("athlete"); // "athlete" | "fan"
  const [data, setData] = useState({
    athletes: [],
    schedule: [],
    games: [],
    agent_logs: [],
  });

  const fetchDashboard = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/dashboard`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("Backend not reachable:", err);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleLogHours = async (athleteId) => {
    await fetch(`${API_BASE}/api/athletes/${athleteId}/log-hours`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ extra_hours: 3 }),
    });
    fetchDashboard();
  };

  const handleHitl = async (athleteId, decision) => {
    await fetch(`${API_BASE}/api/athletes/${athleteId}/hitl`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ decision }),
    });
    fetchDashboard();
  };

  const handleReprice = async (gameId) => {
    await fetch(`${API_BASE}/api/games/${gameId}/reprice`, {
      method: "POST",
    });
    fetchDashboard();
  };

  const handleBookTicket = async (gameId) => {
    await fetch(`${API_BASE}/api/games/${gameId}/book`, {
      method: "POST",
    });
    fetchDashboard();
  };

  const handleReset = async () => {
    await fetch(`${API_BASE}/api/reset`, {
      method: "POST",
    });
    fetchDashboard();
  };

  return (
    <div>
      {/* TOP SUPER APP COMMAND BAR */}
      <header className="topbar">
        <div className="brand">
          <ShieldCheck size={24} color="#38bdf8" />
          <span>Collegiate Athletics Super App (MVP)</span>
        </div>

        <div className="controls">
          {/* DI vs DIII Adaptive Tier Switch */}
          <div className="toggle-group">
            <button
              className={`toggle-btn ${division === "DI" ? "active-tier" : ""}`}
              onClick={() => setDivision("DI")}
            >
              DI Enterprise ($145K/yr)
            </button>
            <button
              className={`toggle-btn ${division === "DIII" ? "active-tier" : ""}`}
              onClick={() => setDivision("DIII")}
            >
              DII/III Turnkey ($18.5K/yr)
            </button>
          </div>

          {/* Desktop vs Mobile Surface Switch */}
          <div className="toggle-group">
            <button
              className={`toggle-btn ${surface === "desktop" ? "active" : ""}`}
              onClick={() => setSurface("desktop")}
            >
              <Monitor size={15} /> Staff Desktop
            </button>
            <button
              className={`toggle-btn ${surface === "mobile" ? "active" : ""}`}
              onClick={() => setSurface("mobile")}
            >
              <Smartphone size={15} /> Mobile Mini-Apps
            </button>
          </div>

          {/* 1-CLICK RESET DEMO BUTTON */}
          <button
            className="btn btn-outline"
            style={{ background: "#1e293b", color: "#f8fafc", borderColor: "#334155" }}
            onClick={handleReset}
          >
            <RotateCcw size={14} /> Reset Demo
          </button>
        </div>
      </header>

      {/* ADAPTIVE TIER BANNER */}
      <div className={`banner ${division === "DIII" ? "d3" : ""}`}>
        <span>
          {division === "DI"
            ? "Active Mode: Division I Enterprise — NIL Exchange, Dynamic Yield Pricing & Full CARA/GPS Telemetry Enabled."
            : "Active Mode: Division II/III Turnkey — Simplified UI, NIL Complexity Hidden, Zero-Hardware Fixed Ticketing."}
        </span>
        <span>MCP Runtime: Online</span>
      </div>

      {/* MAIN CONTAINER */}
      <main className="container">
        {/* LIVE TCO & ROI FINANCIAL IMPACT STRIP */}
        <div className="kpi-strip">
          <div className="kpi-card">
            <div className="kpi-label">Annual Platform SaaS</div>
            <div className="kpi-value">
              {division === "DI" ? "$145,000 / yr" : "$18,500 / yr"}
            </div>
            <div className="kpi-sub">
              {division === "DI"
                ? "Replaces 28 legacy vendor contracts"
                : "1-click Turnkey onboarding (< 72 hrs)"}
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">Net Year-1 School Gain</div>
            <div className="kpi-value" style={{ color: "#15803d" }}>
              {division === "DI" ? "+$955,000 / yr" : "+$91,500 / yr"}
            </div>
            <div className="kpi-sub">
              {division === "DI"
                ? "$380K SaaS saved + $575K margin retained"
                : "$42K SaaS saved + $49.5K new net revenue"}
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">Ticketing & Donor Fee</div>
            <div className="kpi-value">
              {division === "DI" ? "2.5% + $0.75" : "$1.00 / paid"}
            </div>
            <div className="kpi-sub">
              {division === "DI"
                ? "0% on donor gifts (vs. 8–15% legacy)"
                : "$0.00 on free student/community tickets"}
            </div>
          </div>
        </div>

        {surface === "desktop" ? (
          /* ================= DESKTOP COMMAND SUITE ================= */
          <div className="desktop-grid">
            {/* MINI-APP 1: COMPLIANCE & ELIGIBILITY */}
            <div className="card">
              <div className="card-title">
                <ShieldCheck size={20} color="#2563eb" />
                Mini-App 1: NCAA Compliance & Eligibility (Agent A1)
              </div>

              <table>
                <thead>
                  <tr>
                    <th>Athlete</th>
                    <th>Sport</th>
                    <th>GPA</th>
                    <th>Weekly CARA</th>
                    {division === "DI" && <th>NIL Status</th>}
                    <th>Status</th>
                    <th>Demo Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.athletes.map((ath) => (
                    <tr key={ath.id}>
                      <td><strong>{ath.name}</strong></td>
                      <td>{ath.sport}</td>
                      <td>{ath.gpa}</td>
                      <td>
                        <strong>{ath.cara_hours}</strong> / 20 hrs
                      </td>
                      {division === "DI" && (
                        <td>
                          <span className="badge blue">NIL Verified</span>
                        </td>
                      )}
                      <td>
                        <span
                          className={`badge ${
                            ath.status === "HITL Pending"
                              ? "amber"
                              : ath.status.includes("Restricted")
                              ? "red"
                              : "green"
                          }`}
                        >
                          {ath.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-outline"
                          onClick={() => handleLogHours(ath.id)}
                        >
                          +3 Practice Hrs
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* HUMAN-IN-THE-LOOP (HITL) ALERTS */}
              {data.athletes
                .filter((a) => a.ai_alert)
                .map((ath) => (
                  <div key={ath.id} className="hitl-box">
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 700, color: "#92400e" }}>
                      <AlertTriangle size={16} />
                      Agent A1 Alert — {ath.name} (Human-in-the-Loop Gate)
                    </div>
                    <p style={{ marginTop: 6 }}>{ath.ai_alert}</p>
                    <div className="hitl-actions">
                      <button
                        className="btn btn-success"
                        onClick={() => handleHitl(ath.id, "approve")}
                      >
                        <CheckCircle size={14} /> Approve Waiver
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleHitl(ath.id, "block")}
                      >
                        <XCircle size={14} /> Block & Cap at 20h
                      </button>
                    </div>
                  </div>
                ))}
            </div>

            {/* LIVE AI AGENT TELEMETRY CONSOLE */}
            <div className="card">
              <div className="card-title">
                <Cpu size={20} color="#7c3aed" />
                Live MCP Agent Activity (Sense → Plan → Act)
              </div>
              <div>
                {data.agent_logs.map((log, idx) => (
                  <div key={idx} className="log-item">
                    <div className="log-meta">
                      <span>{log.agent}</span>
                      <span style={{ color: "#64748b", fontWeight: 400 }}>
                        {log.time}
                      </span>
                    </div>
                    <div>{log.action}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* ================= MOBILE MINI-APP CONTAINER ================= */
          <div className="mobile-wrapper">
            <div className="phone-frame">
              <div className="phone-header">
                <div style={{ fontSize: 12, color: "#94a3b8" }}>
                  AthleticsJSBridge • {division} Mode
                </div>
                <div style={{ fontWeight: 700, fontSize: 16, marginTop: 2 }}>
                  Wildcats Super App
                </div>
              </div>

              <div className="phone-tabs">
                <button
                  className={`phone-tab ${mobileTab === "athlete" ? "active" : ""}`}
                  onClick={() => setMobileTab("athlete")}
                >
                  <Calendar size={14} style={{ verticalAlign: "middle", marginRight: 4 }} />
                  Athlete Hub
                </button>
                <button
                  className={`phone-tab ${mobileTab === "fan" ? "active" : ""}`}
                  onClick={() => setMobileTab("fan")}
                >
                  <Ticket size={14} style={{ verticalAlign: "middle", marginRight: 4 }} />
                  Fan Ticketing
                </button>
              </div>

              <div className="phone-body">
                {mobileTab === "athlete" ? (
                  /* MINI-APP 4: ATHLETE COMMAND CENTER */
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>
                      Today's Team Schedule (Mini-App 4)
                    </div>
                    {data.schedule.map((item) => (
                      <div key={item.id} className="mini-card">
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#2563eb", fontWeight: 700 }}>
                          <span>{item.time}</span>
                          <span className="badge blue">{item.type}</span>
                        </div>
                        <div style={{ fontWeight: 600, marginTop: 4, fontSize: 14 }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
                          {item.location}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* MINI-APP 9/10: FAN PORTAL & DYNAMIC TICKETING */
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>
                      Upcoming Games & NFC Tickets (Mini-App 9)
                    </div>
                    {data.games.map((game) => (
                      <div key={game.id} className="mini-card">
                        <div style={{ fontWeight: 700, fontSize: 14 }}>
                          {game.matchup}
                        </div>
                        <div style={{ fontSize: 12, color: "#64748b", margin: "4px 0 8px" }}>
                          {game.date} • {game.venue}
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                          <span className="badge green">
                            {game.seats_left} seats left
                          </span>
                          <span style={{ fontSize: 18, fontWeight: 800 }}>
                            ${game.current_price}
                          </span>
                        </div>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button
                            className="btn btn-primary"
                            style={{ flex: 1, justifyContent: "center" }}
                            onClick={() => handleBookTicket(game.id)}
                          >
                            Book NFC Ticket
                          </button>
                          {division === "DI" && (
                            <button
                              className="btn btn-outline"
                              onClick={() => handleReprice(game.id)}
                            >
                              <TrendingUp size={14} /> AI Price
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}