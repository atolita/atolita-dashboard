import { useState } from "react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

// ── DATA ─────────────────────────────────────────────────────────────────────

const COWS = [
  {
    id: "ATL-0042", name: "Estrella", status: "Healthy", lactationMonth: 8,
    breed: "Holstein Friesian", age: "4 years", farmLocation: "Farm B-3, Laguna",
    daysInMilk: 224, gestationStatus: "Open — Ready for AI",
    temp: 38.5, heartRate: 72, activity: 94, rumination: 87, weight: 542,
    milkToday: 19.5, milkAvg: 18.2, milkTarget: 25,
    healthScore: 94, births: 2,
    owned: "1/1 (Full Ownership)", purchaseDate: "March 2026",
    monthlyProceedsEst: 21840, monthlyCost: 6800,
    tags: ["Top Producer", "Breeding Ready"],
    alerts: [],
    milkHistory: [
      { month: "May", yield: 16.2 }, { month: "Jun", yield: 17.8 },
      { month: "Jul", yield: 18.4 }, { month: "Aug", yield: 19.1 },
      { month: "Sep", yield: 18.7 }, { month: "Oct", yield: 19.5 },
    ],
    vetHistory: [
      { date: "Oct 12 2026", event: "Routine Health Check", vet: "Dr. Reyes", notes: "All vitals normal. Recommended AI in 2–3 weeks.", status: "Completed" },
      { date: "Sep 5 2026", event: "Hoof Trimming", vet: "Farm Staff", notes: "Routine trimming, no issues.", status: "Completed" },
      { date: "Aug 20 2026", event: "Deworming", vet: "Dr. Santos", notes: "Administered per schedule.", status: "Completed" },
    ],
    proceedsHistory: [
      { month: "May", proceeds: 19440, cost: 6800, net: 12640 },
      { month: "Jun", proceeds: 21360, cost: 6800, net: 14560 },
      { month: "Jul", proceeds: 22080, cost: 7100, net: 14980 },
      { month: "Aug", proceeds: 22920, cost: 6900, net: 16020 },
      { month: "Sep", proceeds: 22440, cost: 6800, net: 15640 },
      { month: "Oct", proceeds: 21840, cost: 6800, net: 15040 },
    ],
  },
  {
    id: "ATL-0043", name: "Perla", status: "Pregnant", lactationMonth: 3,
    breed: "Holstein Friesian", age: "3 years", farmLocation: "Farm B-3, Laguna",
    daysInMilk: 84, gestationStatus: "5 months pregnant — Calving Jan 2027",
    temp: 38.8, heartRate: 76, activity: 78, rumination: 82, weight: 568,
    milkToday: 12.1, milkAvg: 13.4, milkTarget: 20,
    healthScore: 88, births: 1,
    owned: "1/1 (Full Ownership)", purchaseDate: "March 2026",
    monthlyProceedsEst: 14520, monthlyCost: 6800,
    tags: ["Pregnant", "Calf Due Jan 2027"],
    alerts: [{ level: "info", msg: "Milk yield may decrease in final trimester — this is normal." }],
    milkHistory: [
      { month: "May", yield: 14.2 }, { month: "Jun", yield: 15.1 },
      { month: "Jul", yield: 14.8 }, { month: "Aug", yield: 13.9 },
      { month: "Sep", yield: 13.2 }, { month: "Oct", yield: 12.1 },
    ],
    vetHistory: [
      { date: "Oct 8 2026", event: "Pregnancy Check", vet: "Dr. Reyes", notes: "5 months confirmed. Calf position normal.", status: "Completed" },
      { date: "Sep 12 2026", event: "Nutrition Adjustment", vet: "Dr. Santos (Dietician)", notes: "Increased calcium supplement for late gestation.", status: "Completed" },
    ],
    proceedsHistory: [
      { month: "May", proceeds: 17040, cost: 6800, net: 10240 },
      { month: "Jun", proceeds: 18120, cost: 6800, net: 11320 },
      { month: "Jul", proceeds: 17760, cost: 6900, net: 10860 },
      { month: "Aug", proceeds: 16680, cost: 7200, net: 9480 },
      { month: "Sep", proceeds: 15840, cost: 7200, net: 8640 },
      { month: "Oct", proceeds: 14520, cost: 7200, net: 7320 },
    ],
  },
  {
    id: "ATL-0042-C1", name: "Luningning", status: "Heifer", lactationMonth: 0,
    breed: "Holstein Friesian", age: "11 months", farmLocation: "Farm B-3, Laguna",
    daysInMilk: 0, gestationStatus: "Not yet bred — AI eligible at 15 months",
    temp: 38.3, heartRate: 80, activity: 96, rumination: 72, weight: 298,
    milkToday: 0, milkAvg: 0, milkTarget: 0,
    healthScore: 97, births: 0,
    owned: "Offspring of ATL-0042", purchaseDate: "Calved Nov 2025",
    monthlyProceedsEst: 0, monthlyCost: 2300,
    tags: ["Heifer", "First Offspring", "12mo Coverage Included"],
    alerts: [{ level: "info", msg: "First breeding window opens in ~4 months. Consult dietician for pre-breeding nutrition plan." }],
    milkHistory: [],
    vetHistory: [
      { date: "Oct 1 2026", event: "Growth Assessment", vet: "Dr. Reyes", notes: "Weight 298kg — on track for breed average. Healthy development.", status: "Completed" },
      { date: "Aug 5 2026", event: "Vaccination Schedule", vet: "Dr. Santos", notes: "FMD, BVD completed per import protocol.", status: "Completed" },
    ],
    proceedsHistory: [],
  },
];

const HERD_DECISIONS = [
  { id: 1, cow: "Perla (ATL-0043)", event: "Calf Born — Jan 2027 (est.)", decision: "Retain or Sell", deadline: "Jan 2027", status: "Upcoming", options: ["Retain for herd growth", "Sell through Atolita Sales"] },
  { id: 2, cow: "Estrella (ATL-0042)", event: "AI Breeding Window", decision: "Proceed with AI?", deadline: "Nov 2026", status: "Action Required", options: ["Proceed with AI (Sexed semen)", "Skip this cycle"] },
];

const SUMMARY = {
  totalCows: 3, lactating: 2, pregnant: 1, heifers: 1,
  estMonthlyProceeds: 36360, totalMonthlyCost: 15900,
  estNetMonthly: 20460,
  totalProceedsYTD: 198720,
  programMonth: 8,
};

// ── UTILS ─────────────────────────────────────────────────────────────────────

const fmt = (n) => "₱" + n.toLocaleString();
const statusColor = { Healthy: "#5A9B4E", Pregnant: "#C8922A", Heifer: "#6B8EAD", Alert: "#B85C5C" };
const statusBg = { Healthy: "rgba(90,155,78,0.15)", Pregnant: "rgba(200,146,42,0.15)", Heifer: "rgba(107,142,173,0.15)", Alert: "rgba(184,92,92,0.15)" };

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#1E1A10", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#F5EFE0" }}>
        <div style={{ marginBottom: 4, color: "#9A8E7C", letterSpacing: 1 }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color, marginBottom: 2 }}>
            {p.name}: {p.name?.includes("₱") || p.name?.includes("roceeds") || p.name?.includes("ost") || p.name?.includes("et") ? fmt(p.value) : p.value + (p.name === "Yield" ? "L" : "")}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// ── COMPONENTS ────────────────────────────────────────────────────────────────

function VitalRing({ value, max = 100, color, icon, label }) {
  const r = 28, circ = 2 * Math.PI * r;
  const fill = (value / max) * circ;
  return (
    <div style={{ textAlign: "center" }}>
      <svg width="72" height="72" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="5" />
        <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="5"
          strokeDasharray={`${fill} ${circ}`} strokeLinecap="round"
          style={{ transition: "stroke-dasharray 1s ease" }} />
        <text x="36" y="40" textAnchor="middle" style={{ transform: "rotate(90deg)", transformOrigin: "36px 36px", fontSize: 14, fill: "#FDFAF3", fontFamily: "serif", fontWeight: 700 }}>
          {icon}
        </text>
      </svg>
      <div style={{ fontSize: 15, fontFamily: "Georgia, serif", fontWeight: 700, color: "#FDFAF3", marginTop: 2 }}>{value}{label === "Temp" ? "°C" : label === "HR" ? "" : "%"}</div>
      <div style={{ fontSize: 10, color: "#7A6E5C", letterSpacing: 1, textTransform: "uppercase" }}>{label}</div>
    </div>
  );
}

function MilkBar({ today, avg, target }) {
  const pct = Math.min((today / target) * 100, 100);
  const avgPct = Math.min((avg / target) * 100, 100);
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#7A6E5C", marginBottom: 6 }}>
        <span>Today's Production</span>
        <span style={{ color: "#5A9B4E", fontWeight: 500 }}>{today}L / {target}L target</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 6, height: 10, position: "relative", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, #3D6B35, #E8B84B)", borderRadius: 6, transition: "width 1.2s ease" }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: `${avgPct}%`, width: 2, background: "rgba(255,255,255,0.3)", borderRadius: 2 }} title={`${avg}L 6-month avg`} />
      </div>
      <div style={{ fontSize: 10, color: "#7A6E5C", marginTop: 5, display: "flex", gap: 16 }}>
        <span>▏ {avg}L 6-mo. avg</span>
        <span style={{ color: "rgba(122,110,92,0.6)" }}>Estimates only — not guaranteed</span>
      </div>
    </div>
  );
}

function AlertBadge({ alert }) {
  const colors = { info: { bg: "rgba(107,142,173,0.12)", border: "rgba(107,142,173,0.3)", text: "#A8C4D8" }, warn: { bg: "rgba(200,146,42,0.12)", border: "rgba(200,146,42,0.3)", text: "#E8B84B" } };
  const c = colors[alert.level] || colors.info;
  return (
    <div style={{ background: c.bg, border: `1px solid ${c.border}`, borderRadius: 8, padding: "10px 14px", fontSize: 12, color: c.text, lineHeight: 1.5, marginBottom: 8 }}>
      ℹ️ {alert.msg}
    </div>
  );
}

function CowCard({ cow, selected, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: selected ? "rgba(61,107,53,0.18)" : "rgba(255,255,255,0.03)",
      border: `1px solid ${selected ? "rgba(61,107,53,0.5)" : "rgba(255,255,255,0.08)"}`,
      borderRadius: 12, padding: "16px 18px", cursor: "pointer",
      transition: "all 0.2s", marginBottom: 10,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 16, color: "#FDFAF3", fontWeight: 700 }}>{cow.name}</div>
          <div style={{ fontSize: 11, color: "#7A6E5C", letterSpacing: 1 }}>{cow.id}</div>
        </div>
        <div style={{ background: statusBg[cow.status], border: `1px solid ${statusColor[cow.status]}40`, color: statusColor[cow.status], padding: "3px 10px", borderRadius: 20, fontSize: 10, letterSpacing: 1, textTransform: "uppercase" }}>
          {cow.status}
        </div>
      </div>
      <div style={{ display: "flex", gap: 16, fontSize: 12, color: "#9A8E7C" }}>
        <span>🥛 {cow.milkAvg > 0 ? `${cow.milkAvg}L avg` : "Pre-lactation"}</span>
        <span>❤️ {cow.healthScore}/100</span>
      </div>
      {cow.tags.map(t => (
        <span key={t} style={{ display: "inline-block", marginTop: 6, marginRight: 5, background: "rgba(200,146,42,0.1)", color: "#C8922A", padding: "2px 8px", borderRadius: 20, fontSize: 10, letterSpacing: 1 }}>{t}</span>
      ))}
    </div>
  );
}

// ── VIEWS ─────────────────────────────────────────────────────────────────────

function OverviewView({ onSelectCow }) {
  return (
    <div>
      {/* Summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Total Herd Size", value: SUMMARY.totalCows, sub: `${SUMMARY.lactating} lactating · ${SUMMARY.heifers} heifer`, icon: "🐄" },
          { label: "Est. Monthly Milk Proceeds", value: fmt(SUMMARY.estMonthlyProceeds), sub: "Based on ₱40/L avg · Estimate only", icon: "🥛" },
          { label: "Est. Monthly Operating Cost", value: fmt(SUMMARY.totalMonthlyCost), sub: "Feed · Rental · Ops · Vet · Tech", icon: "📋" },
          { label: "Est. Net Proceeds (Oct)", value: fmt(SUMMARY.estNetMonthly), sub: "Indicative only — not guaranteed", icon: "📈", accent: true },
        ].map((card, i) => (
          <div key={i} style={{
            background: card.accent ? "linear-gradient(135deg, rgba(61,107,53,0.18), rgba(26,18,8,0.6))" : "rgba(255,255,255,0.04)",
            border: `1px solid ${card.accent ? "rgba(61,107,53,0.35)" : "rgba(255,255,255,0.08)"}`,
            borderRadius: 12, padding: "20px 22px",
            animation: `fadeUp 0.4s ease ${i * 0.08}s both`,
          }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>{card.icon}</div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: card.value.toString().length > 7 ? 20 : 24, fontWeight: 700, color: card.accent ? "#5A9B4E" : "#E8B84B", marginBottom: 4 }}>{card.value}</div>
            <div style={{ fontSize: 12, color: "#FDFAF3", marginBottom: 3 }}>{card.label}</div>
            <div style={{ fontSize: 10, color: "#7A6E5C", lineHeight: 1.4 }}>{card.sub}</div>
          </div>
        ))}
      </div>

      {/* YTD + Herd chart */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 24 }}>
          <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Est. Monthly Proceeds vs. Cost</div>
          <div style={{ fontSize: 10, color: "#7A6E5C", marginBottom: 16 }}>Indicative estimates · Herd combined · Not guaranteed</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={COWS[0].proceedsHistory.map((d, i) => ({
              month: d.month,
              Proceeds: d.proceeds + (COWS[1].proceedsHistory[i]?.proceeds || 0),
              Cost: d.cost + (COWS[1].proceedsHistory[i]?.cost || 0),
            }))}>
              <defs>
                <linearGradient id="gP" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A9B4E" stopOpacity={0.3} /><stop offset="100%" stopColor="#5A9B4E" stopOpacity={0} /></linearGradient>
                <linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C8922A" stopOpacity={0.2} /><stop offset="100%" stopColor="#C8922A" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#7A6E5C" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#7A6E5C" }} axisLine={false} tickLine={false} tickFormatter={v => "₱" + (v / 1000).toFixed(0) + "k"} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="Proceeds" stroke="#5A9B4E" fill="url(#gP)" strokeWidth={2} name="Est. Proceeds" />
              <Area type="monotone" dataKey="Cost" stroke="#C8922A" fill="url(#gC)" strokeWidth={2} name="Est. Cost" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 24 }}>
          <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Daily Milk Production by Cow</div>
          <div style={{ fontSize: 10, color: "#7A6E5C", marginBottom: 16 }}>Litres/day · 6-month trend · Estimates based on IoT data</div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={COWS[0].milkHistory.map((d, i) => ({ month: d.month, Estrella: d.yield, Perla: COWS[1].milkHistory[i]?.yield || 0 }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#7A6E5C" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#7A6E5C" }} axisLine={false} tickLine={false} tickFormatter={v => v + "L"} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="Estrella" stroke="#E8B84B" strokeWidth={2} dot={false} name="Estrella" />
              <Line type="monotone" dataKey="Perla" stroke="#6B8EAD" strokeWidth={2} dot={false} name="Perla" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Herd decisions */}
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 24, marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>⚖️ Pending Herd Decisions</div>
        {HERD_DECISIONS.map(d => (
          <div key={d.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <div>
              <div style={{ fontSize: 13, color: "#FDFAF3", fontWeight: 500, marginBottom: 4 }}>{d.decision}</div>
              <div style={{ fontSize: 11, color: "#7A6E5C" }}>{d.cow} · Due {d.deadline}</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ background: d.status === "Action Required" ? "rgba(184,92,92,0.15)" : "rgba(107,142,173,0.12)", color: d.status === "Action Required" ? "#E89090" : "#A8C4D8", padding: "3px 12px", borderRadius: 20, fontSize: 10, letterSpacing: 1 }}>{d.status}</span>
              <button style={{ background: "rgba(61,107,53,0.2)", border: "1px solid rgba(61,107,53,0.4)", color: "#5A9B4E", padding: "6px 16px", borderRadius: 6, fontSize: 11, cursor: "pointer", letterSpacing: 1 }}>Review →</button>
            </div>
          </div>
        ))}
      </div>

      {/* Cow quick links */}
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 24 }}>
        <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>🐄 Your Herd</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {COWS.map(cow => (
            <div key={cow.id} onClick={() => onSelectCow(cow)} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: 16, cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(61,107,53,0.4)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontFamily: "Georgia, serif", fontSize: 15, color: "#FDFAF3", fontWeight: 700 }}>{cow.name}</span>
                <span style={{ background: statusBg[cow.status], color: statusColor[cow.status], padding: "2px 8px", borderRadius: 20, fontSize: 10 }}>{cow.status}</span>
              </div>
              <div style={{ fontSize: 11, color: "#7A6E5C", marginBottom: 4 }}>{cow.id} · {cow.farmLocation}</div>
              <div style={{ fontSize: 12, color: "#9A8E7C" }}>❤️ {cow.healthScore}/100 · {cow.milkAvg > 0 ? `🥛 ${cow.milkAvg}L avg` : "Pre-lactation"}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 16, padding: "12px 16px", background: "rgba(26,10,10,0.5)", border: "1px solid rgba(107,37,37,0.3)", borderRadius: 8, fontSize: 11, color: "rgba(245,239,224,0.45)", lineHeight: 1.6 }}>
        ⚠️ All milk proceeds figures are indicative estimates based on ₱40/litre fixed rate (first 2 years) and industry averages. Actual production and proceeds are not guaranteed. Livestock farming involves biological and operational risks including disease, reproductive failure, and mortality.
      </div>
    </div>
  );
}

function CowDetailView({ cow }) {
  const [tab, setTab] = useState("health");
  const tabs = [
    { id: "health", label: "Health & Vitals" },
    { id: "production", label: "Milk Production" },
    { id: "finances", label: "Proceeds & Costs" },
    { id: "records", label: "Vet Records" },
  ];

  return (
    <div>
      {/* Cow header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, padding: "24px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <span style={{ fontSize: 36 }}>🐄</span>
            <div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 900, color: "#FDFAF3" }}>{cow.name}</div>
              <div style={{ fontSize: 12, color: "#7A6E5C", letterSpacing: 1 }}>{cow.id} · {cow.breed} · {cow.age}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
            <span style={{ background: statusBg[cow.status], border: `1px solid ${statusColor[cow.status]}50`, color: statusColor[cow.status], padding: "4px 14px", borderRadius: 20, fontSize: 11, letterSpacing: 1 }}>● {cow.status}</span>
            {cow.tags.map(t => <span key={t} style={{ background: "rgba(200,146,42,0.1)", color: "#C8922A", padding: "4px 12px", borderRadius: 20, fontSize: 10, letterSpacing: 1 }}>{t}</span>)}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 11, color: "#7A6E5C", marginBottom: 4 }}>{cow.farmLocation}</div>
          <div style={{ fontSize: 11, color: "#7A6E5C", marginBottom: 4 }}>{cow.gestationStatus}</div>
          <div style={{ fontSize: 11, color: "#7A6E5C" }}>{cow.owned}</div>
        </div>
      </div>

      {/* Alerts */}
      {cow.alerts.map((a, i) => <AlertBadge key={i} alert={a} />)}

      {/* Tabs */}
      <div style={{ display: "flex", gap: 2, marginBottom: 20, background: "rgba(255,255,255,0.03)", padding: 4, borderRadius: 10, width: "fit-content" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            background: tab === t.id ? "rgba(61,107,53,0.3)" : "transparent",
            border: tab === t.id ? "1px solid rgba(61,107,53,0.4)" : "1px solid transparent",
            color: tab === t.id ? "#5A9B4E" : "#7A6E5C",
            padding: "8px 18px", borderRadius: 8, fontSize: 12, cursor: "pointer",
            letterSpacing: 0.5, transition: "all 0.2s", fontFamily: "inherit",
          }}>{t.label}</button>
        ))}
      </div>

      {/* TAB: Health */}
      {tab === "health" && (
        <div style={{ animation: "fadeUp 0.3s ease both" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 28, marginBottom: 20 }}>
            <VitalRing value={cow.temp} max={41} color="#E8B84B" icon="🌡" label="Temp" />
            <VitalRing value={cow.heartRate} max={120} color="#E87070" icon="💓" label="HR bpm" />
            <VitalRing value={cow.activity} max={100} color="#5A9B4E" icon="🏃" label="Activity" />
            <VitalRing value={cow.rumination} max={100} color="#6B8EAD" icon="🌿" label="Rumination" />
            <VitalRing value={cow.healthScore} max={100} color="#E8B84B" icon="⭐" label="Health Score" />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 24 }}>
              <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Vital Details</div>
              {[
                ["Body Temperature", `${cow.temp}°C`, cow.temp >= 38 && cow.temp <= 39.5 ? "Normal range" : "Monitor", cow.temp >= 38 && cow.temp <= 39.5 ? "#5A9B4E" : "#E8B84B"],
                ["Heart Rate", `${cow.heartRate} bpm`, "Normal range (60–90)", "#5A9B4E"],
                ["Activity Level", `${cow.activity}%`, "High activity — good sign", "#5A9B4E"],
                ["Rumination Score", `${cow.rumination}%`, cow.rumination > 80 ? "Good" : "Below average — monitor", cow.rumination > 80 ? "#5A9B4E" : "#E8B84B"],
                ["Weight", `${cow.weight} kg`, "Recorded last check", "#9A8E7C"],
              ].map(([k, v, note, c]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontSize: 12, color: "#9A8E7C" }}>{k}</span>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 15, color: "#FDFAF3" }}>{v}</div>
                    <div style={{ fontSize: 10, color: c }}>{note}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 24 }}>
              <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Location & Status</div>
              <div style={{ background: "rgba(61,107,53,0.1)", border: "1px solid rgba(61,107,53,0.2)", borderRadius: 10, padding: 20, marginBottom: 16, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>📍</div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 16, color: "#FDFAF3", marginBottom: 4 }}>{cow.farmLocation}</div>
                <div style={{ fontSize: 11, color: "#7A6E5C" }}>Last GPS update: 4 minutes ago</div>
              </div>
              <div style={{ fontSize: 11, color: "#7A6E5C", marginBottom: 8 }}>Gestation / Reproductive Status:</div>
              <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "12px 16px", fontSize: 13, color: "#FDFAF3", lineHeight: 1.5 }}>{cow.gestationStatus}</div>
              <div style={{ marginTop: 16, fontSize: 11, color: "#7A6E5C" }}>Births on record: <span style={{ color: "#E8B84B", fontFamily: "Georgia, serif", fontSize: 16 }}>{cow.births}</span></div>
              <div style={{ marginTop: 4, fontSize: 11, color: "#7A6E5C" }}>Days in milk: <span style={{ color: "#FDFAF3" }}>{cow.daysInMilk > 0 ? cow.daysInMilk + " days" : "N/A"}</span></div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: Production */}
      {tab === "production" && (
        <div style={{ animation: "fadeUp 0.3s ease both" }}>
          {cow.milkAvg === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 24px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, color: "#7A6E5C" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🐮</div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 20, color: "#FDFAF3", marginBottom: 8 }}>Pre-Lactation Heifer</div>
              <div style={{ fontSize: 13, lineHeight: 1.7 }}>{cow.name} has not yet entered her first lactation cycle.<br />First breeding window expected in approximately 4 months.</div>
            </div>
          ) : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 20 }}>
                {[
                  { label: "Today's Production", value: `${cow.milkToday}L`, sub: "IoT milk machine reading · Estimate" },
                  { label: "6-Month Avg/Day", value: `${cow.milkAvg}L`, sub: "Rolling average" },
                  { label: "Target / Day", value: `${cow.milkTarget}L`, sub: "Farm target — not guaranteed" },
                ].map((s, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "20px 22px" }}>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 700, color: "#E8B84B" }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: "#FDFAF3", margin: "4px 0" }}>{s.label}</div>
                    <div style={{ fontSize: 10, color: "#7A6E5C" }}>{s.sub}</div>
                  </div>
                ))}
              </div>

              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 24, marginBottom: 20 }}>
                <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Daily Milk Yield — 6 Month Trend</div>
                <div style={{ fontSize: 10, color: "#7A6E5C", marginBottom: 16 }}>Litres/day · IoT data · Estimates only</div>
                <MilkBar today={cow.milkToday} avg={cow.milkAvg} target={cow.milkTarget} />
                <div style={{ marginTop: 20 }}>
                  <ResponsiveContainer width="100%" height={180}>
                    <AreaChart data={cow.milkHistory}>
                      <defs><linearGradient id="gM" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E8B84B" stopOpacity={0.3} /><stop offset="100%" stopColor="#E8B84B" stopOpacity={0} /></linearGradient></defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#7A6E5C" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 10, fill: "#7A6E5C" }} axisLine={false} tickLine={false} tickFormatter={v => v + "L"} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="yield" stroke="#E8B84B" fill="url(#gM)" strokeWidth={2} name="Yield" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 24 }}>
                <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Milk Purchase Arrangement</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
                  {[
                    { label: "Purchase Rate (Yr 1–2)", value: "₱40.00/litre", note: "Fixed rate · Per Purchase Agreement" },
                    { label: "Est. Monthly Milk Proceeds", value: fmt(cow.monthlyProceedsEst), note: "Indicative · Based on avg yield · Not guaranteed" },
                    { label: "Milk Buyer", value: "Atolita Farms", note: "Exclusive offtake per Agreement Sec. 13" },
                  ].map((s, i) => (
                    <div key={i} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "14px 16px" }}>
                      <div style={{ fontFamily: "Georgia, serif", fontSize: 16, color: "#5A9B4E", marginBottom: 4 }}>{s.value}</div>
                      <div style={{ fontSize: 12, color: "#FDFAF3", marginBottom: 3 }}>{s.label}</div>
                      <div style={{ fontSize: 10, color: "#7A6E5C", lineHeight: 1.4 }}>{s.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB: Finances */}
      {tab === "finances" && (
        <div style={{ animation: "fadeUp 0.3s ease both" }}>
          {cow.proceedsHistory.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 24px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, color: "#7A6E5C" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 20, color: "#FDFAF3", marginBottom: 8 }}>No Proceeds Yet</div>
              <div style={{ fontSize: 13 }}>Proceeds tracking will begin once {cow.name} enters her first lactation cycle.</div>
            </div>
          ) : (
            <>
              <div style={{ background: "rgba(26,10,10,0.6)", border: "1px solid rgba(107,37,37,0.3)", borderRadius: 10, padding: "12px 18px", marginBottom: 20, fontSize: 11, color: "rgba(245,239,224,0.5)", lineHeight: 1.6 }}>
                ⚠️ All figures are indicative estimates based on ₱40/litre milk rate and recorded production data. They are not guaranteed income, profit, or investment return. The milk purchase rate is subject to annual review after 24 months per the Purchase Agreement.
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
                {[
                  { label: "Est. Proceeds YTD", value: fmt(cow.proceedsHistory.reduce((s, d) => s + d.proceeds, 0)), color: "#5A9B4E" },
                  { label: "Total Costs YTD", value: fmt(cow.proceedsHistory.reduce((s, d) => s + d.cost, 0)), color: "#E8B84B" },
                  { label: "Est. Net YTD", value: fmt(cow.proceedsHistory.reduce((s, d) => s + d.net, 0)), color: "#A8C4D8" },
                ].map((s, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "20px 22px" }}>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 700, color: s.color }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: "#FDFAF3", marginTop: 4 }}>{s.label}</div>
                    <div style={{ fontSize: 10, color: "#7A6E5C", marginTop: 2 }}>Indicative estimate only</div>
                  </div>
                ))}
              </div>

              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 24, marginBottom: 20 }}>
                <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Monthly Proceeds vs. Cost — Estimate</div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={cow.proceedsHistory} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#7A6E5C" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "#7A6E5C" }} axisLine={false} tickLine={false} tickFormatter={v => "₱" + (v / 1000).toFixed(0) + "k"} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="proceeds" fill="#5A9B4E" radius={[4, 4, 0, 0]} name="Est. Proceeds" />
                    <Bar dataKey="cost" fill="rgba(200,146,42,0.5)" radius={[4, 4, 0, 0]} name="Est. Cost" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Monthly statement table */}
              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 24 }}>
                <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Monthly Statement — Estimates</div>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr style={{ color: "#7A6E5C", letterSpacing: 1, fontSize: 10, textTransform: "uppercase" }}>
                      {["Month", "Est. Proceeds", "Est. Costs", "Est. Net", ""].map(h => (
                        <th key={h} style={{ textAlign: "left", padding: "8px 12px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cow.proceedsHistory.map((row, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                        <td style={{ padding: "12px", color: "#FDFAF3" }}>{row.month} 2026</td>
                        <td style={{ padding: "12px", color: "#5A9B4E", fontFamily: "Georgia, serif" }}>{fmt(row.proceeds)}</td>
                        <td style={{ padding: "12px", color: "#E8B84B", fontFamily: "Georgia, serif" }}>{fmt(row.cost)}</td>
                        <td style={{ padding: "12px", color: "#A8C4D8", fontFamily: "Georgia, serif" }}>{fmt(row.net)}</td>
                        <td style={{ padding: "12px" }}><span style={{ fontSize: 10, color: "#7A6E5C" }}>Estimate</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB: Vet Records */}
      {tab === "records" && (
        <div style={{ animation: "fadeUp 0.3s ease both" }}>
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 24, marginBottom: 20 }}>
            <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>🩺 Veterinary & Care Records</div>
            {cow.vetHistory.map((rec, i) => (
              <div key={i} style={{ padding: "16px 0", borderBottom: i < cow.vetHistory.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#FDFAF3", marginBottom: 2 }}>{rec.event}</div>
                    <div style={{ fontSize: 11, color: "#7A6E5C" }}>{rec.vet}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 11, color: "#9A8E7C" }}>{rec.date}</div>
                    <span style={{ background: "rgba(90,155,78,0.15)", color: "#5A9B4E", padding: "2px 8px", borderRadius: 20, fontSize: 10 }}>{rec.status}</span>
                  </div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#9A8E7C", lineHeight: 1.6 }}>{rec.notes}</div>
              </div>
            ))}
          </div>

          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 24 }}>
            <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>📋 Asset Information</div>
            {[
              ["Cow ID", cow.id], ["Breed", cow.breed], ["Age", cow.age],
              ["Purchase Date", cow.purchaseDate], ["Ownership", cow.owned],
              ["Births on Record", cow.births], ["Farm Location", cow.farmLocation],
              ["Health Score", `${cow.healthScore}/100`],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.06)", fontSize: 13 }}>
                <span style={{ color: "#7A6E5C" }}>{k}</span>
                <span style={{ color: "#FDFAF3" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState("overview");
  const [selectedCow, setSelectedCow] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSelectCow = (cow) => {
    setSelectedCow(cow);
    setView("cow");
  };

  const navItems = [
    { id: "overview", icon: "◈", label: "Overview" },
    { id: "herd", icon: "🐄", label: "My Herd" },
    { id: "decisions", icon: "⚖️", label: "Herd Decisions" },
    { id: "metaverse", icon: "🌐", label: "Farm View" },
  ];

  return (
    <div style={{ display: "flex", height: "100vh", background: "#110E08", color: "#F5EFE0", fontFamily: "'DM Sans', system-ui, sans-serif", overflow: "hidden" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #110E08; }
        ::-webkit-scrollbar-thumb { background: #3D6B35; border-radius: 2px; }
        button { font-family: inherit; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>

      {/* SIDEBAR */}
      <aside style={{
        width: sidebarOpen ? 220 : 64, flexShrink: 0,
        background: "#0D0A06",
        borderRight: "1px solid rgba(255,255,255,0.07)",
        display: "flex", flexDirection: "column",
        transition: "width 0.25s ease", overflow: "hidden",
      }}>
        {/* Logo */}
        <div style={{ padding: "20px 16px", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #3D6B35, #C8922A)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>🐄</div>
          {sidebarOpen && <div style={{ fontFamily: "Georgia, serif", fontSize: 14, fontWeight: 700, color: "#E8B84B", lineHeight: 1.2 }}>Atolita<br /><span style={{ fontSize: 10, color: "#7A6E5C", fontFamily: "inherit", fontWeight: 400, letterSpacing: 1 }}>COWPRENEUR</span></div>}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => { setView(item.id); if (item.id !== "cow") setSelectedCow(null); }} style={{
              display: "flex", alignItems: "center", gap: 10,
              width: "100%", padding: "10px 10px",
              background: view === item.id ? "rgba(61,107,53,0.2)" : "transparent",
              border: view === item.id ? "1px solid rgba(61,107,53,0.35)" : "1px solid transparent",
              borderRadius: 8, color: view === item.id ? "#5A9B4E" : "#7A6E5C",
              fontSize: 13, cursor: "pointer", marginBottom: 2, textAlign: "left",
              transition: "all 0.15s",
            }}>
              <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
              {sidebarOpen && item.label}
            </button>
          ))}

          {sidebarOpen && (
            <div style={{ marginTop: 16, padding: "0 2px" }}>
              <div style={{ fontSize: 10, color: "#5A4E3C", letterSpacing: 2, textTransform: "uppercase", padding: "6px 10px", marginBottom: 6 }}>Your Herd</div>
              {COWS.map(cow => (
                <button key={cow.id} onClick={() => handleSelectCow(cow)} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  width: "100%", padding: "9px 10px",
                  background: selectedCow?.id === cow.id ? "rgba(61,107,53,0.15)" : "transparent",
                  border: selectedCow?.id === cow.id ? "1px solid rgba(61,107,53,0.3)" : "1px solid transparent",
                  borderRadius: 8, cursor: "pointer", marginBottom: 2, textAlign: "left",
                  transition: "all 0.15s",
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: statusColor[cow.status], flexShrink: 0, animation: cow.status === "Healthy" ? "pulse 2s infinite" : "none" }} />
                  <div style={{ flex: 1, overflow: "hidden" }}>
                    <div style={{ fontSize: 12, color: selectedCow?.id === cow.id ? "#FDFAF3" : "#9A8E7C", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{cow.name}</div>
                    <div style={{ fontSize: 10, color: "#5A4E3C" }}>{cow.id}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </nav>

        {/* Collapse toggle */}
        <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ padding: "14px 16px", background: "transparent", border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", color: "#5A4E3C", cursor: "pointer", fontSize: 16, textAlign: sidebarOpen ? "right" : "center" }}>
          {sidebarOpen ? "◀" : "▶"}
        </button>
      </aside>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Top bar */}
        <header style={{ padding: "14px 28px", background: "#0D0A06", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
          <div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 18, color: "#FDFAF3", fontWeight: 700 }}>
              {view === "overview" && "Herd Overview"}
              {view === "herd" && "My Herd"}
              {view === "cow" && selectedCow && `${selectedCow.name} — ${selectedCow.id}`}
              {view === "decisions" && "Herd Decisions"}
              {view === "metaverse" && "Farm View"}
            </div>
            <div style={{ fontSize: 11, color: "#7A6E5C", marginTop: 2 }}>CowPreneur Dashboard · Program Month 8 · October 2026</div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ background: "rgba(26,10,10,0.8)", border: "1px solid rgba(107,37,37,0.35)", borderRadius: 6, padding: "5px 12px", fontSize: 10, color: "rgba(245,239,224,0.45)", letterSpacing: 0.5 }}>
              All figures: indicative estimates only
            </div>
            <div style={{ width: 34, height: 34, background: "linear-gradient(135deg, #3D6B35, #C8922A)", borderRadius: 50, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>👤</div>
          </div>
        </header>

        {/* Content */}
        <main style={{ flex: 1, overflowY: "auto", padding: 28 }}>

          {view === "overview" && <OverviewView onSelectCow={handleSelectCow} />}

          {view === "cow" && selectedCow && <CowDetailView cow={selectedCow} />}

          {view === "herd" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                {COWS.map(cow => (
                  <div key={cow.id} onClick={() => handleSelectCow(cow)} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 24, cursor: "pointer", transition: "all 0.2s", animation: "fadeUp 0.4s ease both" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(61,107,53,0.4)"; e.currentTarget.style.background = "rgba(61,107,53,0.08)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                      <div style={{ fontFamily: "Georgia, serif", fontSize: 22, color: "#FDFAF3", fontWeight: 700 }}>{cow.name}</div>
                      <span style={{ background: statusBg[cow.status], color: statusColor[cow.status], padding: "3px 10px", borderRadius: 20, fontSize: 10, letterSpacing: 1, border: `1px solid ${statusColor[cow.status]}30` }}>{cow.status}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#7A6E5C", marginBottom: 14 }}>{cow.id} · {cow.breed} · {cow.age}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                      {[
                        ["❤️ Health", `${cow.healthScore}/100`],
                        ["🥛 Daily Avg", cow.milkAvg > 0 ? `${cow.milkAvg}L` : "N/A"],
                        ["📍 Location", "Farm B-3"],
                        ["🐣 Births", cow.births],
                      ].map(([k, v]) => (
                        <div key={k} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "10px 12px" }}>
                          <div style={{ fontSize: 10, color: "#7A6E5C" }}>{k}</div>
                          <div style={{ fontFamily: "Georgia, serif", fontSize: 15, color: "#FDFAF3", marginTop: 2 }}>{v}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ fontSize: 11, color: "#5A9B4E", letterSpacing: 0.5 }}>{cow.gestationStatus}</div>
                    <div style={{ marginTop: 14, display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {cow.tags.map(t => <span key={t} style={{ background: "rgba(200,146,42,0.1)", color: "#C8922A", padding: "2px 8px", borderRadius: 20, fontSize: 10 }}>{t}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === "decisions" && (
            <div style={{ animation: "fadeUp 0.4s ease both" }}>
              <div style={{ marginBottom: 20, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 24 }}>
                <div style={{ fontSize: 11, color: "#C8922A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>⚖️ About Herd Decisions</div>
                <p style={{ fontSize: 13, color: "#9A8E7C", lineHeight: 1.7 }}>
                  Herd expansion is not automatic. It is decision-driven. As a CowPreneur, you decide whether to retain female offspring for long-term herd scaling, or sell through Atolita's channels for cash flow. Your outcome depends entirely on your strategy and risk tolerance.
                </p>
              </div>
              {HERD_DECISIONS.map(d => (
                <div key={d.id} style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${d.status === "Action Required" ? "rgba(184,92,92,0.3)" : "rgba(255,255,255,0.08)"}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <div>
                      <div style={{ fontFamily: "Georgia, serif", fontSize: 18, color: "#FDFAF3", marginBottom: 4 }}>{d.decision}</div>
                      <div style={{ fontSize: 12, color: "#7A6E5C" }}>{d.cow} · Due {d.deadline}</div>
                    </div>
                    <span style={{ background: d.status === "Action Required" ? "rgba(184,92,92,0.15)" : "rgba(107,142,173,0.12)", color: d.status === "Action Required" ? "#E89090" : "#A8C4D8", padding: "5px 14px", borderRadius: 20, fontSize: 11, letterSpacing: 1 }}>{d.status}</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 16 }}>
                    {d.options.map(opt => (
                      <button key={opt} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "14px 16px", fontSize: 13, color: "#FDFAF3", cursor: "pointer", textAlign: "left", transition: "all 0.2s", fontFamily: "inherit" }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(61,107,53,0.5)"; e.currentTarget.style.background = "rgba(61,107,53,0.12)"; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}>
                        → {opt}
                      </button>
                    ))}
                  </div>
                  <div style={{ fontSize: 11, color: "#7A6E5C" }}>Contact your Atolita Business Consultant before submitting a decision.</div>
                </div>
              ))}
            </div>
          )}

          {view === "metaverse" && (
            <div style={{ animation: "fadeUp 0.4s ease both" }}>
              <div style={{ background: "linear-gradient(135deg, #0D1F0A, #162B2E, #1A1A0A)", border: "1px solid rgba(90,155,78,0.2)", borderRadius: 20, height: 400, position: "relative", overflow: "hidden", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ position: "absolute", inset: 0, opacity: 0.12, backgroundImage: "linear-gradient(rgba(90,155,78,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(90,155,78,0.5) 1px, transparent 1px)", backgroundSize: "30px 30px", transform: "perspective(400px) rotateX(40deg) scale(1.5)", transformOrigin: "bottom" }} />
                <div style={{ display: "flex", gap: 48, position: "relative", zIndex: 1 }}>
                  {COWS.filter(c => c.status !== "Heifer" || true).map((cow, i) => (
                    <div key={cow.id} onClick={() => handleSelectCow(cow)} style={{ textAlign: "center", cursor: "pointer", animation: `fadeUp 0.5s ease ${i * 0.15}s both` }}>
                      <div style={{ fontSize: 44, filter: `drop-shadow(0 0 12px ${statusColor[cow.status]}60)`, animation: `pulse ${2 + i * 0.5}s ease-in-out infinite` }}>🐄</div>
                      <div style={{ marginTop: 8, background: `${statusBg[cow.status]}`, border: `1px solid ${statusColor[cow.status]}40`, borderRadius: 8, padding: "4px 10px" }}>
                        <div style={{ fontSize: 11, color: statusColor[cow.status], letterSpacing: 1 }}>{cow.name}</div>
                        <div style={{ fontSize: 10, color: "#7A6E5C" }}>{cow.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ position: "absolute", top: 16, right: 16, background: "rgba(200,146,42,0.15)", border: "1px solid rgba(200,146,42,0.3)", color: "#E8B84B", padding: "5px 14px", borderRadius: 20, fontSize: 10, letterSpacing: 1 }}>🌐 FARM B-3 LIVE VIEW</div>
                <div style={{ position: "absolute", bottom: 16, left: 16, fontSize: 11, color: "rgba(122,110,92,0.6)" }}>Click a cow to view details · Full 3D metaverse coming soon</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                {[{ icon: "📍", t: "Real-Time Location", s: "GPS tracking via smart collar · Updated every 15 min" }, { icon: "🌿", t: "Farm B-3, Laguna", s: "3 cows currently on-site · Micro-farm managed by Atolita" }, { icon: "🌐", t: "Full 3D View Coming", s: "WebGL farm twin under development · Click-to-inspect each cow" }].map((c, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 20 }}>
                    <div style={{ fontSize: 24, marginBottom: 10 }}>{c.icon}</div>
                    <div style={{ fontSize: 14, color: "#FDFAF3", marginBottom: 6 }}>{c.t}</div>
                    <div style={{ fontSize: 12, color: "#7A6E5C", lineHeight: 1.6 }}>{c.s}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
