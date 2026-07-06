import React, { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine
} from "recharts";

const NAVY = "#0B1B32";
const CARD = "#122A4E";
const CARD2 = "#0F2340";
const INK = "#E9EEF6";
const MUTE = "#8CA0BE";
const TEAL = "#2DD4BF";
const GOLD = "#F5B942";
const RED = "#F2545B";
const GREEN = "#33C08C";
const GRID = "#1E3A63";

const dscrData = [
  { year: "FY22", Base: 2.27, Upside: 2.27, Downside: 2.27 },
  { year: "FY23", Base: 2.75, Upside: 2.75, Downside: 2.75 },
  { year: "FY24", Base: 3.50, Upside: 3.50, Downside: 3.50 },
  { year: "FY25", Base: 2.70, Upside: 3.82, Downside: 2.22 },
  { year: "FY26", Base: 4.31, Upside: 4.86, Downside: 2.39 },
  { year: "FY27", Base: 4.31, Upside: 5.89, Downside: 2.00 },
];

const leverageData = [
  { year: "FY22", Base: 0.75, Upside: 0.75, Downside: 0.75 },
  { year: "FY23", Base: 0.31, Upside: 0.31, Downside: 0.31 },
  { year: "FY24", Base: 0.07, Upside: 0.07, Downside: 0.07 },
  { year: "FY25", Base: 0.52, Upside: 0.45, Downside: 0.68 },
  { year: "FY26", Base: 0.36, Upside: 0.29, Downside: 0.61 },
  { year: "FY27", Base: 0.22, Upside: 0.17, Downside: 0.53 },
];

const customerConc = [
  { name: "Customer A", value: 18 },
  { name: "Customer B", value: 12 },
  { name: "Customer C", value: 9 },
  { name: "All Others (47)", value: 61 },
];
const sectorConc = [
  { name: "Construction", value: 55 },
  { name: "Energy & Resource", value: 30 },
  { name: "Infrastructure / Gov't", value: 15 },
];
const PIE_COLORS = [TEAL, GOLD, "#5B8DEF", "#3A5578"];
const SECTOR_COLORS = [TEAL, "#5B8DEF", GOLD];

const watchlistHistory = [
  { q: "Q3 2025", status: "Green", note: "Satisfactory" },
  { q: "Q4 2025", status: "Green", note: "Satisfactory" },
  { q: "Q1 2026", status: "Yellow", note: "AR days rose" },
  { q: "Q2 2026", status: "Green", note: "Satisfactory" },
];

const covenants = [
  { name: "Minimum DSCR", threshold: "1.25x", current: "3.50x", status: "PASS" },
  { name: "Maximum Total Debt / EBITDA", threshold: "3.00x", current: "0.07x", status: "PASS" },
  { name: "Minimum Current Ratio", threshold: "1.20x", current: "2.30x", status: "PASS" },
];

function StatusPill({ status }) {
  const color = status === "PASS" || status === "Green" ? GREEN : status === "Yellow" ? GOLD : RED;
  const label = status === "Green" ? "SATISFACTORY" : status === "Yellow" ? "WATCH" : status;
  return (
    <span style={{
      background: `${color}22`, color, border: `1px solid ${color}66`,
      borderRadius: 999, padding: "3px 10px", fontSize: 11, fontWeight: 700,
      letterSpacing: "0.06em", fontFamily: "'JetBrains Mono', monospace"
    }}>{label}</span>
  );
}

function Card({ title, children, span }) {
  return (
    <div style={{
      background: CARD, border: `1px solid ${GRID}`, borderRadius: 10,
      padding: "16px 18px", gridColumn: span ? `span ${span}` : undefined,
      display: "flex", flexDirection: "column"
    }}>
      <div style={{ color: MUTE, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em",
        textTransform: "uppercase", marginBottom: 10, fontFamily: "'JetBrains Mono', monospace" }}>{title}</div>
      {children}
    </div>
  );
}

function KPI({ label, value, sub, accent }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={{ color: MUTE, fontSize: 11, marginBottom: 4 }}>{label}</div>
      <div style={{ color: accent || INK, fontSize: 26, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{value}</div>
      {sub && <div style={{ color: MUTE, fontSize: 11, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

export default function Dashboard() {
  const [scenario, setScenario] = useState("Base");
  const scenColor = scenario === "Base" ? TEAL : scenario === "Upside" ? GREEN : RED;

  return (
    <div style={{
      minHeight: "100vh", background: NAVY, color: INK,
      fontFamily: "'Inter', -apple-system, sans-serif", padding: "24px 28px"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&display=swap');
      `}</style>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end",
        marginBottom: 20, borderBottom: `1px solid ${GRID}`, paddingBottom: 16 }}>
        <div>
          <div style={{ color: MUTE, fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>
            Portfolio Monitoring — Commercial Credit
          </div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>
            Cascadia Fabrication &amp; Supply Ltd. <span style={{ color: TEAL }}>·</span>{" "}
            <span style={{ color: MUTE, fontWeight: 500, fontSize: 15 }}>$10.0M Facility</span>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: MUTE, fontSize: 11 }}>Next Annual Review</div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 15, color: GOLD, fontWeight: 700 }}>
            Jul 5, 2027 · 365 days
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 14, marginBottom: 18, flexWrap: "wrap" }}>
        <Card title="Watchlist Status"><div style={{display:"flex",alignItems:"center",gap:10}}>
          <StatusPill status="Green" /><span style={{fontSize:13,color:MUTE}}>as of FY2024A</span></div></Card>
        <Card title="Current DSCR"><KPI value="3.50x" sub="vs. 1.25x covenant min" accent={TEAL} /></Card>
        <Card title="Current Leverage"><KPI value="0.07x" sub="vs. 3.00x covenant max" accent={TEAL} /></Card>
        <Card title="Concentration Flag"><KPI value="39%" sub="top-3 customers of revenue" accent={GOLD} /></Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        <Card title="DSCR Drift — Historical + Scenario Trajectory">
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={dscrData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid stroke={GRID} strokeDasharray="3 3" />
              <XAxis dataKey="year" stroke={MUTE} fontSize={12} />
              <YAxis stroke={MUTE} fontSize={12} domain={[0, 6.5]} />
              <Tooltip contentStyle={{ background: CARD2, border: `1px solid ${GRID}`, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <ReferenceLine y={1.25} stroke={RED} strokeDasharray="5 3" label={{ value: "Covenant 1.25x", fill: RED, fontSize: 10, position: "insideTopLeft" }} />
              <Line type="monotone" dataKey="Base" stroke={TEAL} strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Upside" stroke={GREEN} strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Downside" stroke={RED} strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Leverage Trend — Total Debt / EBITDA">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={leverageData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid stroke={GRID} strokeDasharray="3 3" />
              <XAxis dataKey="year" stroke={MUTE} fontSize={12} />
              <YAxis stroke={MUTE} fontSize={12} />
              <Tooltip contentStyle={{ background: CARD2, border: `1px solid ${GRID}`, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <ReferenceLine y={3.0} stroke={RED} strokeDasharray="5 3" label={{ value: "Max 3.00x", fill: RED, fontSize: 10, position: "insideTopLeft" }} />
              <Bar dataKey="Base" fill={TEAL} radius={[3,3,0,0]} />
              <Bar dataKey="Upside" fill={GREEN} radius={[3,3,0,0]} />
              <Bar dataKey="Downside" fill={RED} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.3fr", gap: 14, marginBottom: 14 }}>
        <Card title="Customer Concentration">
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie data={customerConc} dataKey="value" nameKey="name" innerRadius={42} outerRadius={70} paddingAngle={2}>
                {customerConc.map((e,i)=><Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: CARD2, border: `1px solid ${GRID}`, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{display:"flex", flexDirection:"column", gap:4, marginTop:6}}>
            {customerConc.map((e,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:12}}>
                <span style={{color:MUTE}}><span style={{display:"inline-block",width:8,height:8,borderRadius:2,background:PIE_COLORS[i],marginRight:6}}/>{e.name}</span>
                <span style={{fontFamily:"'JetBrains Mono', monospace"}}>{e.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="End-Market Concentration">
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie data={sectorConc} dataKey="value" nameKey="name" innerRadius={42} outerRadius={70} paddingAngle={2}>
                {sectorConc.map((e,i)=><Cell key={i} fill={SECTOR_COLORS[i % SECTOR_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: CARD2, border: `1px solid ${GRID}`, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{display:"flex", flexDirection:"column", gap:4, marginTop:6}}>
            {sectorConc.map((e,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:12}}>
                <span style={{color:MUTE}}><span style={{display:"inline-block",width:8,height:8,borderRadius:2,background:SECTOR_COLORS[i],marginRight:6}}/>{e.name}</span>
                <span style={{fontFamily:"'JetBrains Mono', monospace"}}>{e.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Covenant Compliance Snapshot">
          <div style={{display:"flex", flexDirection:"column", gap:10}}>
            {covenants.map((c,i)=>(
              <div key={i} style={{display:"flex", justifyContent:"space-between", alignItems:"center",
                paddingBottom:8, borderBottom: i<covenants.length-1 ? `1px solid ${GRID}` : "none"}}>
                <div>
                  <div style={{fontSize:12.5}}>{c.name}</div>
                  <div style={{fontSize:11, color:MUTE}}>Threshold: {c.threshold} · Actual: {c.current}</div>
                </div>
                <StatusPill status={c.status} />
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, paddingTop: 10, borderTop: `1px solid ${GRID}` }}>
            <div style={{ color: MUTE, fontSize: 11, marginBottom: 6 }}>WATCHLIST MOVEMENT — TRAILING 4Q</div>
            {watchlistHistory.map((w,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                <span style={{color:MUTE}}>{w.q}</span>
                <span style={{display:"flex",alignItems:"center",gap:6}}>
                  <span style={{fontSize:11,color:MUTE}}>{w.note}</span>
                  <StatusPill status={w.status} />
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 4 }}>
        <span style={{ color: MUTE, fontSize: 11 }}>Scenario lens:</span>
        {["Base","Upside","Downside"].map(s => (
          <button key={s} onClick={()=>setScenario(s)} style={{
            background: scenario===s ? (s==="Base"?TEAL:s==="Upside"?GREEN:RED) : "transparent",
            color: scenario===s ? NAVY : MUTE, border: `1px solid ${GRID}`, borderRadius: 6,
            padding: "4px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer"
          }}>{s}</button>
        ))}
        <span style={{ color: scenColor, fontSize: 12, marginLeft: 8, fontFamily: "'JetBrains Mono', monospace" }}>
          FY2027 DSCR: {scenario==="Base"?"4.31x":scenario==="Upside"?"5.89x":"2.00x"}
        </span>
      </div>
    </div>
  );
}
