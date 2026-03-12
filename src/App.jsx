import "./index.css";
import { useState } from "react";

// =========== DIAGRAM DATA ===========
const LANES = [
  { id: "division", label: "DIVISION", y: 15, h: 100, color: "#818CF8" },
  { id: "priority", label: "PRIORITY", y: 130, h: 100, color: "#A78BFA" },
  { id: "bow", label: "BOW", y: 245, h: 215, color: "#C084FC" },
  { id: "investment", label: "INVESTMENT", y: 475, h: 100, color: "#F472B6" },
];

const diagramNodes = [
  { id: "div-toa", label: "Division\nTOA", x: 355, y: 38, w: 132, h: 52, lane: "division", type: "artifact" },
  { id: "div-dashboard", label: "Division\nDashboard", x: 555, y: 38, w: 132, h: 52, lane: "division", type: "artifact" },
  { id: "pri-toa", label: "Priority\nTOA", x: 355, y: 153, w: 132, h: 52, lane: "priority", type: "artifact" },
  { id: "pri-dashboard", label: "Priority\nDashboard", x: 555, y: 153, w: 132, h: 52, lane: "priority", type: "artifact" },
  { id: "bow-toa", label: "BOW\nTOA", x: 375, y: 275, w: 122, h: 48, lane: "bow", type: "artifact" },
  { id: "bow-dashboard", label: "BOW\nDashboard", x: 575, y: 275, w: 122, h: 48, lane: "bow", type: "artifact" },
  { id: "learning-agenda", label: "Learning\nAgenda", x: 375, y: 390, w: 122, h: 48, lane: "bow", type: "artifact" },
  { id: "outcomes-framework", label: "Outcomes\nFramework", x: 575, y: 390, w: 122, h: 48, lane: "bow", type: "artifact" },
  { id: "roi-estimate", label: "ROI\nEstimate", x: 575, y: 505, w: 115, h: 48, lane: "investment", type: "artifact" },
  { id: "exec-metrics", label: "Execution\nMetrics", x: 430, y: 505, w: 115, h: 48, lane: "investment", type: "artifact" },
  { id: "impact-metrics", label: "Impact\nMetrics", x: 285, y: 505, w: 115, h: 48, lane: "investment", type: "artifact" },
  { id: "da-dashboard", label: "DA\nDashboard", x: 30, y: 38, w: 128, h: 48, lane: "none", type: "workstream" },
  { id: "sector-context", label: "Sector\nContext Work", x: 30, y: 110, w: 128, h: 48, lane: "none", type: "workstream" },
  { id: "core-deliverables", label: "Core\nDeliverables", x: 30, y: 275, w: 128, h: 48, lane: "none", type: "workstream" },
  { id: "knowledge-graph", label: "Knowledge\nGraph", x: 30, y: 360, w: 128, h: 48, lane: "none", type: "workstream" },
  { id: "gitlab-roi", label: "GitLab\nROI", x: 30, y: 505, w: 128, h: 48, lane: "none", type: "workstream" },
  { id: "k12-impact", label: "K-12 Impact\nEstimate", x: 30, y: 575, w: 128, h: 48, lane: "none", type: "workstream" },
  { id: "ddspm", label: "DDSPM", x: 790, y: 370, w: 95, h: 36, lane: "none", type: "person" },
  { id: "inv-owner", label: "Investment\nOwner", x: 780, y: 425, w: 110, h: 44, lane: "none", type: "person" },
  { id: "grantee", label: "Grantee", x: 790, y: 520, w: 95, h: 36, lane: "none", type: "person" },
];

const edgeDefs = [
  { from: "pri-dashboard", to: "div-dashboard", data: ["Execution metrics", "Impact metrics", "ROI estimate"], route: [{x:621,y:153},{x:621,y:90}] },
  { from: "pri-toa", to: "div-toa", data: ["Prior learning", "Decision points"], route: [{x:421,y:153},{x:421,y:90}] },
  { from: "bow-dashboard", to: "pri-dashboard", data: ["Execution metrics", "Impact metrics", "ROI estimate"], route: [{x:636,y:275},{x:636,y:230},{x:600,y:230},{x:600,y:205}] },
  { from: "bow-toa", to: "pri-toa", data: ["Prior learning", "Decision points"], route: [{x:436,y:275},{x:436,y:235},{x:400,y:235},{x:400,y:205}] },
  { from: "learning-agenda", to: "bow-toa", data: ["Prior learning", "Decision points"], route: [{x:436,y:390},{x:436,y:323}] },
  { from: "outcomes-framework", to: "bow-toa", data: ["Execution metrics", "Impact metrics"], route: [{x:575,y:400},{x:540,y:400},{x:540,y:310},{x:497,y:310}] },
  { from: "outcomes-framework", to: "bow-dashboard", data: ["ROI estimate", "Execution metrics", "Impact metrics"], route: [{x:636,y:390},{x:636,y:323}] },
  { from: "da-dashboard", to: "div-dashboard", data: ["Design parameters"], route: [{x:158,y:52},{x:200,y:52},{x:200,y:22},{x:600,y:22},{x:600,y:38}] },
  { from: "sector-context", to: "div-dashboard", data: ["Sector data"], route: [{x:158,y:125},{x:210,y:125},{x:210,y:16},{x:630,y:16},{x:630,y:38}] },
  { from: "sector-context", to: "learning-agenda", data: ["Prior learning"], route: [{x:158,y:143},{x:220,y:143},{x:220,y:404},{x:375,y:404}] },
  { from: "sector-context", to: "roi-estimate", data: ["Sector data"], route: [{x:158,y:148},{x:215,y:148},{x:215,y:460},{x:720,y:460},{x:720,y:520},{x:690,y:520}] },
  { from: "core-deliverables", to: "bow-toa", data: ["Design parameters"], route: [{x:158,y:290},{x:250,y:290},{x:250,y:288},{x:375,y:288}] },
  { from: "core-deliverables", to: "learning-agenda", data: ["Design parameters"], route: [{x:158,y:305},{x:240,y:305},{x:240,y:414},{x:375,y:414}] },
  { from: "core-deliverables", to: "outcomes-framework", data: ["Design parameters"], route: [{x:158,y:315},{x:230,y:315},{x:230,y:440},{x:610,y:440},{x:610,y:438}] },
  { from: "knowledge-graph", to: "learning-agenda", data: ["Prior learning"], route: [{x:158,y:384},{x:250,y:384},{x:250,y:395},{x:375,y:395}] },
  { from: "knowledge-graph", to: "roi-estimate", data: ["Sector data"], route: [{x:158,y:395},{x:255,y:395},{x:255,y:455},{x:725,y:455},{x:725,y:530},{x:690,y:530}] },
  { from: "gitlab-roi", to: "roi-estimate", data: ["ROI model"], route: [{x:158,y:540},{x:200,y:540},{x:200,y:590},{x:650,y:590},{x:650,y:553}] },
  { from: "k12-impact", to: "gitlab-roi", data: ["Implementation insights"], route: [{x:94,y:575},{x:94,y:553}] },
  { from: "ddspm", to: "learning-agenda", data: ["Prior learning", "Decision points"], route: [{x:790,y:388},{x:750,y:388},{x:750,y:350},{x:530,y:350},{x:530,y:408},{x:497,y:408}] },
  { from: "inv-owner", to: "learning-agenda", data: ["Learning questions"], route: [{x:780,y:447},{x:750,y:447},{x:750,y:448},{x:520,y:448},{x:520,y:424},{x:497,y:424}] },
  { from: "grantee", to: "exec-metrics", data: ["Investment data"], route: [{x:790,y:533},{x:750,y:533},{x:750,y:600},{x:500,y:600},{x:500,y:553}] },
  { from: "grantee", to: "impact-metrics", data: ["Investment data"], route: [{x:790,y:543},{x:755,y:543},{x:755,y:610},{x:345,y:610},{x:345,y:553}] },
  { from: "exec-metrics", to: "outcomes-framework", data: ["Execution metrics"], route: [{x:510,y:505},{x:510,y:480},{x:610,y:480},{x:610,y:438}] },
  { from: "impact-metrics", to: "outcomes-framework", data: ["Impact metrics"], route: [{x:342,y:505},{x:342,y:470},{x:645,y:470},{x:645,y:438}] },
  { from: "roi-estimate", to: "outcomes-framework", data: ["ROI estimate"], route: [{x:632,y:505},{x:632,y:438}] },
  { from: "exec-metrics", to: "roi-estimate", data: ["Metrics"], route: [{x:487,y:553},{x:487,y:570},{x:620,y:570},{x:620,y:553}] },
  { from: "impact-metrics", to: "roi-estimate", data: ["Metrics"], route: [{x:370,y:553},{x:370,y:580},{x:605,y:580},{x:605,y:553}] },
];

const ownershipTable = [
  { name: "Division Dashboard", type: "Artifact", owner: "Central MLE" },
  { name: "Division TOA", type: "Artifact", owner: "Central MLE" },
  { name: "Priority Dashboard", type: "Artifact", owner: "Directors" },
  { name: "Priority TOA", type: "Artifact", owner: "DDSPMs + DDMLEs" },
  { name: "BOW Dashboard", type: "Artifact", owner: "DDSPM + DDMLE" },
  { name: "BOW TOA", type: "Artifact", owner: "DDSPMs + DDMLEs" },
  { name: "Learning Agenda", type: "Artifact", owner: "DDMLEs" },
  { name: "Outcomes Framework", type: "Artifact", owner: "DDMLEs" },
  { name: "Execution Metrics", type: "Artifact", owner: "MLE Officers" },
  { name: "Impact Metrics", type: "Artifact", owner: "MLE Officers" },
  { name: "ROI Estimate", type: "Artifact", owner: "Data Team" },
  { name: "DA Dashboard", type: "Workstream", owner: "DA" },
  { name: "Sector Context Work", type: "Workstream", owner: "SPARK Team" },
  { name: "Core Deliverables", type: "Workstream", owner: "Bellwether" },
  { name: "Knowledge Graph", type: "Workstream", owner: "Data Team" },
  { name: "GitLab ROI", type: "Workstream", owner: "Data Team" },
  { name: "K-12 Impact Estimate", type: "Workstream", owner: "K-12 Team" },
];

const typeStyles = {
  artifact: { bg: "#0F172A", border: "#A78BFA", text: "#E2E8F0", selBg: "#1E1B4B" },
  workstream: { bg: "#0F1A14", border: "#4ADE80", text: "#BBF7D0", selBg: "#14532D" },
  person: { bg: "#1C1917", border: "#FB923C", text: "#FED7AA", selBg: "#431407" },
};

function edgeColor(e) {
  const fn = diagramNodes.find(n => n.id === e.from);
  if (fn.type === "workstream") return "#4ADE80";
  if (fn.type === "person") return "#FB923C";
  if (fn.lane === "investment") return "#F472B6";
  if (fn.lane === "bow") return "#C084FC";
  if (fn.lane === "priority") return "#A78BFA";
  return "#818CF8";
}

function buildSvgPath(pts) {
  const r = 8;
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    if (i < pts.length - 1) {
      const prev = pts[i - 1], cur = pts[i], next = pts[i + 1];
      const d1x = cur.x - prev.x, d1y = cur.y - prev.y;
      const d2x = next.x - cur.x, d2y = next.y - cur.y;
      const l1 = Math.sqrt(d1x * d1x + d1y * d1y);
      const l2 = Math.sqrt(d2x * d2x + d2y * d2y);
      if (l1 < 0.1 || l2 < 0.1) { d += ` L${cur.x},${cur.y}`; continue; }
      const cr = Math.min(r, l1 / 2, l2 / 2);
      d += ` L${cur.x - (d1x / l1) * cr},${cur.y - (d1y / l1) * cr} Q${cur.x},${cur.y} ${cur.x + (d2x / l2) * cr},${cur.y + (d2y / l2) * cr}`;
    } else {
      d += ` L${pts[i].x},${pts[i].y}`;
    }
  }
  return d;
}

function midpoint(pts) {
  const mi = Math.floor(pts.length / 2);
  if (pts.length < 2) return { ...pts[0], horiz: true };
  const a = pts[mi - 1], b = pts[mi];
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, horiz: Math.abs(a.y - b.y) < 3 };
}

// =========== GOALS DATA ===========
const goals = [
  {
    num: 1,
    title: "Enable thoughtful decision-making at different altitudes across the division",
    color: "#818CF8",
    questions: [
      "When do we continue, adjust, or pause priorities? How much do investments contribute to our division goals?",
      "What are the tradeoffs between different types of work and investment opportunities?",
      "How does our work relate to what's happening across the sector now, and where we expect it to go?"
    ]
  },
  {
    num: 2,
    title: "Manage performance and resources across our portfolio",
    color: "#4ADE80",
    questions: [
      "Will our mix of investments plausibly hit our 2030 and other horizon goals?",
      "Where are we successfully executing on our strategy and where can we strengthen our impact?",
      "How should we adjust our strategies in response to changes in the sector?"
    ]
  },
  {
    num: 3,
    title: "Learn and improve as a division",
    color: "#FBBF24",
    questions: [
      "What structures, metrics, and cadences will give us the knowledge we need to make more agile decisions?",
      "What metrics will hold us accountable to our equity and impact goals?",
      "What learning questions will help us understand whether and why change is occurring?",
      "How can we routinely surface and share fresh data and insights, and use them to adapt our resourcing and path to impact?"
    ]
  }
];

// =========== WORKSTREAMS DATA ===========
const workstreams = [
  { num: 1, name: "Division-Level Dashboard", owner: "DA", desc: "All-up dashboard that shows performance across division priorities.",
    outputs: ["Dashboard that reflects USLT priorities / decision needs / use cases", "Integration with other MLE workstreams"],
    timelines: ["April", "May"],
    nextSteps: ["OOP to pick up this workstream and ensure strong connection with other MLE workstreams"] },
  { num: 2, name: "MLE Core Deliverables", owner: "Bellwether", desc: "Guidance and supports for teams to bring greater consistency and rigor to key MLE documents.",
    outputs: ["List of essential core deliverables", "Plan for automation", "Map of how core deliverables connect to other work", "Guidance for MLE officers on best practices gathered from the division"],
    timelines: ["March", "March", "March", "March"],
    nextSteps: ["Support Bellwether to integrate MLE lead changes", "Identify essential Core Deliverables to connect to Data's MLE automation", "Connect with EDP work, where possible", "Pressure test / socialize with MLE leads / end users"] },
  { num: 3, name: "GitLab ROI", owner: "Data Team", desc: "Pilot to explore the feasibility of investment- and portfolio-level ROI calculations.",
    outputs: ["Investment-level ROI model for Pillar 2", "BOW-level ROI model for K-12", "Plan for scaling across the division"],
    timelines: ["March", "April", "April"],
    nextSteps: ["Maintain visibility and tighten connections to division dashboard"] },
  { num: 4, name: "K-12 Impact Modeling", owner: "K-12 Team", desc: "Leading work to model impact for K-12 investments and BOWs.",
    outputs: ["Implementation insights to scale to division"],
    timelines: ["April"],
    nextSteps: ["Maintain visibility and identify what can be scaled across division"] },
  { num: 5, name: "Knowledge Graph (KG)", owner: "Data Team", desc: "Tool to scrape and synthesize emerging trends and research related to our impact.",
    outputs: [],
    timelines: [],
    nextSteps: ["Engage with team to connect KG outputs with other MLE workstreams", "Steer UX to reflect division needs"] },
  { num: 6, name: "Sector Context", owner: "SPARK Team", desc: "Workstream to synthesize and report key changes in US education for leadership context.",
    outputs: [],
    timelines: [],
    nextSteps: ["Engage to connect outputs with other MLE workstreams", "Identify key metrics of interest for division-level reporting"] },
  { num: 7, name: "MLE Infrastructure", owner: "OOP", desc: "Infrastructure developed by individual teams that connects to broader MLE work.",
    outputs: ["Plan to connect MLE workstreams"],
    timelines: ["May"],
    nextSteps: ["Engage P/FST colleagues to understand tools they're using (e.g. AirTable) and how they are moving data across MLE altitudes"] },
  { num: 8, name: "Enterprise Data Platform (EDP)", owner: "Data Team", desc: "Infrastructure work to build a common platform for USP teams' MLE and investment data.",
    outputs: ["Plan to connect MLE workstreams", "Infrastructure for MLE workstreams"],
    timelines: ["April", "June"],
    nextSteps: ["Steer to understand what is feasible / what a future state might look like / what this means for INVEST + DSA + UX", "Steer to connect this to other workstreams"] },
  { num: 9, name: "Operating Model", owner: "Bridgespan", desc: "Road map to build infrastructure that connects where we are with where we need to be.",
    outputs: [],
    timelines: [],
    nextSteps: ["Identify opportunities to offer leading perspective on operating practices needed for our MLE"] },
  { num: 10, name: "MLE Planning", owner: "OOP", desc: "Framework to bring coherence between MLE workstreams, ROB, and other Amb'45 changes.",
    outputs: [],
    timelines: [],
    nextSteps: ["Propose solution for top-down, apples-to-apples method for IA / ROI"] },
];

const wsColors = ["#818CF8","#4ADE80","#FBBF24","#F472B6","#67E8F9","#FB923C","#A78BFA","#34D399","#F59E0B","#E879F9"];
const months = ["March", "April", "May", "June", "July"];

// =========== PAGE DEFINITIONS ===========
const pages = [
  { id: "goals", label: "MLE Goals" },
  { id: "workstreams", label: "MLE Workstreams" },
  { id: "connections", label: "MLE Connections" },
  { id: "lookahead", label: "MLE Look-Ahead" },
];

// =========== WORKSTREAMS TABLE ===========
function WorkstreamsPage() {
  const [hovRow, setHovRow] = useState(null);

  return (
    <div style={{ background: "#1E293B", borderRadius: 12, border: "1px solid #334155", overflow: "hidden" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #334155" }}>
            <th style={{ padding: "12px 12px", textAlign: "center", color: "#64748B", fontWeight: 600, width: 40 }}>#</th>
            <th style={{ padding: "12px 12px", textAlign: "left", color: "#64748B", fontWeight: 600, width: 140 }}>Workstream</th>
            <th style={{ padding: "12px 12px", textAlign: "left", color: "#64748B", fontWeight: 600, width: 100 }}>Owner</th>
            <th style={{ padding: "12px 12px", textAlign: "left", color: "#64748B", fontWeight: 600, width: 200 }}>Description</th>
            <th style={{ padding: "12px 12px", textAlign: "left", color: "#64748B", fontWeight: 600 }}>Key Outputs</th>
            <th style={{ padding: "12px 12px", textAlign: "left", color: "#64748B", fontWeight: 600 }}>Next Steps</th>
          </tr>
        </thead>
        <tbody>
          {workstreams.map((ws, wi) => {
            const c = wsColors[(ws.num - 1) % wsColors.length];
            const isHov = hovRow === wi;
            return (
              <tr key={ws.num}
                onMouseEnter={() => setHovRow(wi)}
                onMouseLeave={() => setHovRow(null)}
                style={{ borderBottom: "1px solid #334155", background: isHov ? "#ffffff06" : "transparent", transition: "background 0.1s", verticalAlign: "top" }}>
                <td style={{ padding: "12px 12px", textAlign: "center" }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: c, padding: "2px 8px", borderRadius: 4,
                    border: `1px solid ${c}30`, background: c + "10" }}>{ws.num}</span>
                </td>
                <td style={{ padding: "12px 12px", fontWeight: 600, color: "#F8FAFC", fontSize: 12 }}>{ws.name}</td>
                <td style={{ padding: "12px 12px" }}>
                  <span style={{ color: "#FB923C", fontSize: 9.5, fontWeight: 600, padding: "2px 6px", borderRadius: 4,
                    border: "1px solid #FB923C30", background: "#FB923C10", whiteSpace: "nowrap" }}>{ws.owner}</span>
                </td>
                <td style={{ padding: "12px 12px", color: "#94A3B8", fontSize: 11, lineHeight: 1.5 }}>{ws.desc}</td>
                <td style={{ padding: "12px 12px" }}>
                  {ws.outputs.length > 0 ? ws.outputs.map((o, oi) => (
                    <div key={oi} style={{ display: "flex", gap: 6, alignItems: "flex-start", marginBottom: oi < ws.outputs.length - 1 ? 6 : 0 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: c, opacity: 0.7, minWidth: 22, flexShrink: 0, marginTop: 1 }}>{ws.num}-{oi + 1}</span>
                      <span style={{ fontSize: 11, color: "#CBD5E1", lineHeight: 1.5 }}>{o}</span>
                    </div>
                  )) : <span style={{ fontSize: 11, color: "#475569" }}>—</span>}
                </td>
                <td style={{ padding: "12px 12px" }}>
                  {ws.nextSteps.map((ns, ni) => (
                    <div key={ni} style={{ display: "flex", gap: 6, alignItems: "flex-start", marginBottom: ni < ws.nextSteps.length - 1 ? 6 : 0 }}>
                      <span style={{ color: c, fontSize: 11, flexShrink: 0, marginTop: 0 }}>→</span>
                      <span style={{ fontSize: 11, color: "#CBD5E1", lineHeight: 1.5 }}>{ns}</span>
                    </div>
                  ))}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// =========== OWNERSHIP HOVER ===========
function OwnershipHover() {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position: "relative" }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}>
      <button style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #334155",
        background: show ? "#312E81" : "#1E293B", color: show ? "#C7D2FE" : "#94A3B8",
        cursor: "pointer", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, transition: "all 0.15s" }}>
        <svg width={14} height={14} viewBox="0 0 16 16" fill="none">
          <circle cx={8} cy={8} r={7} stroke="currentColor" strokeWidth={1.5}/>
          <path d="M8 4.5v4M8 11v0.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round"/>
        </svg>
        Ownership
      </button>
      {show && (
        <div style={{ position: "absolute", bottom: 44, right: 0, zIndex: 100, width: 380,
          background: "#1E293B", borderRadius: 10, border: "1px solid #334155",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)", overflow: "hidden" }}>
          <div style={{ padding: "10px 14px", borderBottom: "1px solid #334155" }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, color: "#F8FAFC", margin: 0 }}>Ownership</h3>
          </div>
          <div style={{ maxHeight: 400, overflowY: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #334155" }}>
                  <th style={{ padding: "8px 10px", textAlign: "left", color: "#64748B", fontWeight: 600 }}>Name</th>
                  <th style={{ padding: "8px 6px", textAlign: "left", color: "#64748B", fontWeight: 600 }}>Type</th>
                  <th style={{ padding: "8px 10px", textAlign: "left", color: "#64748B", fontWeight: 600 }}>Owner</th>
                </tr>
              </thead>
              <tbody>
                {ownershipTable.map((row, i) => {
                  const tc = row.type === "Artifact" ? "#A78BFA" : "#4ADE80";
                  return (
                    <tr key={i} style={{ background: i % 2 === 0 ? "transparent" : "#ffffff04" }}>
                      <td style={{ padding: "6px 10px", color: "#E2E8F0", fontWeight: 500 }}>{row.name}</td>
                      <td style={{ padding: "6px 6px" }}>
                        <span style={{ color: tc, fontSize: 9.5, fontWeight: 600, padding: "2px 6px", borderRadius: 4,
                          border: `1px solid ${tc}30`, background: `${tc}10`, whiteSpace: "nowrap" }}>{row.type}</span>
                      </td>
                      <td style={{ padding: "6px 10px" }}>
                        <span style={{ color: "#FB923C", fontSize: 9.5, fontWeight: 600, padding: "2px 6px", borderRadius: 4,
                          border: "1px solid #FB923C30", background: "#FB923C10", whiteSpace: "nowrap" }}>{row.owner}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// =========== LOOK-AHEAD / GANTT ===========
function LookAheadPage() {
  const [hovRow, setHovRow] = useState(null);

  const rows = [];
  workstreams.forEach(ws => {
    if (ws.outputs.length === 0) return;
    rows.push({ type: "ws", ws });
    ws.outputs.forEach((o, oi) => {
      rows.push({ type: "output", ws, output: o, idx: oi, timeline: ws.timelines[oi] || null });
    });
  });

  return (
    <div style={{ background: "#1E293B", borderRadius: 12, border: "1px solid #334155", overflow: "hidden" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #334155" }}>
            <th style={{ padding: "12px 14px", textAlign: "left", color: "#64748B", fontWeight: 600, width: 60 }}>#</th>
            <th style={{ padding: "12px 14px", textAlign: "left", color: "#64748B", fontWeight: 600, minWidth: 280 }}>Workstream / Output</th>
            {months.map(m => (
              <th key={m} style={{ padding: "12px 10px", textAlign: "center", color: "#64748B", fontWeight: 600, width: 80 }}>{m}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => {
            const c = wsColors[(row.ws.num - 1) % wsColors.length];
            const isWs = row.type === "ws";
            const isHov = hovRow === ri;

            if (isWs) {
              return (
                <tr key={ri} style={{ borderBottom: "1px solid #334155", background: "#0F172A" }}>
                  <td style={{ padding: "10px 14px" }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: c, padding: "2px 8px", borderRadius: 4,
                      border: `1px solid ${c}30`, background: c + "10" }}>{row.ws.num}</span>
                  </td>
                  <td colSpan={months.length + 1} style={{ padding: "10px 14px", fontWeight: 700, color: "#F8FAFC", fontSize: 13 }}>
                    {row.ws.name}
                  </td>
                </tr>
              );
            }

            return (
              <tr key={ri}
                onMouseEnter={() => setHovRow(ri)}
                onMouseLeave={() => setHovRow(null)}
                style={{ borderBottom: "1px solid #1E293B20", background: isHov ? "#ffffff06" : "transparent", transition: "background 0.1s" }}>
                <td style={{ padding: "8px 14px" }}>
                  <span style={{ fontSize: 10, fontWeight: 600, color: c, opacity: 0.6 }}>{row.ws.num}-{row.idx + 1}</span>
                </td>
                <td style={{ padding: "8px 14px", color: "#CBD5E1", fontSize: 11, lineHeight: 1.4 }}>{row.output}</td>
                {months.map(m => {
                  const isActive = row.timeline && row.timeline.toLowerCase() === m.toLowerCase();
                  return (
                    <td key={m} style={{ padding: "8px 4px", textAlign: "center" }}>
                      {isActive && (
                        <div style={{ margin: "0 auto", width: "100%", height: 24, borderRadius: 5,
                          background: c + "25", border: `1.5px solid ${c}50`,
                          display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <div style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// =========== MAIN APP ===========
export default function App() {
  const [page, setPage] = useState("goals");
  const [selected, setSelected] = useState(null);
  const [hovEdge, setHovEdge] = useState(null);
  const [hovGoal, setHovGoal] = useState(null);

  const nm = {}; diagramNodes.forEach(n => { nm[n.id] = n; });
  const connE = selected ? edgeDefs.filter(e => e.from === selected || e.to === selected) : [];
  const connIds = new Set();
  if (selected) { connIds.add(selected); connE.forEach(e => { connIds.add(e.from); connIds.add(e.to); }); }
  const sel = selected ? nm[selected] : null;

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", background: "#0F172A", color: "#E2E8F0", minHeight: "100vh", padding: 0 }}>
      {/* Nav bar */}
      <div style={{ background: "#1E293B", borderBottom: "1px solid #334155", padding: "0 24px", display: "flex", alignItems: "center", gap: 24, height: 52 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: "#F8FAFC", marginRight: 16 }}>MLE in US Program</span>
        {pages.map(p => (
          <button key={p.id} onClick={() => { setPage(p.id); setSelected(null); setHovEdge(null); }}
            style={{ padding: "8px 16px", background: page === p.id ? "#312E81" : "transparent",
              border: page === p.id ? "1px solid #818CF850" : "1px solid transparent",
              borderRadius: 6, color: page === p.id ? "#C7D2FE" : "#94A3B8",
              cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all 0.15s" }}>
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 16px" }}>

        {/* ============ PAGE 1: GOALS ============ */}
        {page === "goals" && (
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "#F8FAFC", marginBottom: 4 }}>MLE Goals</h1>
            <p style={{ fontSize: 13, color: "#94A3B8", marginBottom: 28 }}>What are we trying to accomplish? What questions will we be able to answer when we're done?</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {goals.map(g => {
                const isHov = hovGoal === g.num;
                return (
                  <div key={g.num}
                    onMouseEnter={() => setHovGoal(g.num)}
                    onMouseLeave={() => setHovGoal(null)}
                    style={{ background: isHov ? "#1E293B" : "#0F172A", border: `1px solid ${isHov ? g.color + "40" : "#1E293B"}`,
                      borderRadius: 12, padding: "20px 24px", transition: "all 0.2s", cursor: "default" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: g.color + "18",
                        border: `1.5px solid ${g.color}40`, display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 16, fontWeight: 700, color: g.color, flexShrink: 0 }}>
                        {g.num}
                      </div>
                      <h2 style={{ fontSize: 15, fontWeight: 700, color: "#F8FAFC", margin: 0 }}>{g.title}</h2>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingLeft: 50 }}>
                      {g.questions.map((q, qi) => (
                        <div key={qi} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: g.color, opacity: 0.6, marginTop: 6, flexShrink: 0 }} />
                          <p style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.55, margin: 0 }}>{q}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============ PAGE 2: WORKSTREAMS ============ */}
        {page === "workstreams" && (
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "#F8FAFC", marginBottom: 4 }}>MLE Workstreams</h1>
            <p style={{ fontSize: 13, color: "#94A3B8", marginBottom: 20 }}>What efforts are in flight and what is their current status?</p>
            <WorkstreamsPage />
          </div>
        )}

        {/* ============ PAGE 3: CONNECTIONS ============ */}
        {page === "connections" && (
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "#F8FAFC", marginBottom: 4 }}>MLE Connections</h1>
            <p style={{ fontSize: 13, color: "#94A3B8", marginBottom: 16 }}>How does each MLE workstream relate to other work in progress? Click a node to reveal data flow labels. Hover arrows for tooltips.</p>

            <div style={{ display: "flex", gap: 14, marginBottom: 12, fontSize: 11 }}>
              {[{ label: "Artifact", c: "#A78BFA" }, { label: "Workstream", c: "#4ADE80" }, { label: "Person", c: "#FB923C" }].map(l => (
                <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 12, height: 12, borderRadius: 3, border: `2px solid ${l.c}` }} />
                  <span style={{ color: "#94A3B8" }}>{l.label}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <svg width={920} height={640} style={{ display: "block", background: "#0B1120", borderRadius: 12, border: "1px solid #1E293B", flexShrink: 0 }}>
                {LANES.map(l => (
                  <g key={l.id}>
                    <rect x={270} y={l.y} width={460} height={l.h} rx={8} fill={`${l.color}08`} stroke={`${l.color}25`} strokeWidth={1} />
                    <text x={276} y={l.y + 14} fill={`${l.color}90`} fontSize={9} fontWeight={700} letterSpacing={1.2}>{l.label}</text>
                  </g>
                ))}
                <text x={35} y={28} fill="#64748B70" fontSize={9} fontWeight={600} letterSpacing={0.5}>WORKSTREAMS</text>
                <text x={785} y={358} fill="#64748B70" fontSize={9} fontWeight={600} letterSpacing={0.5}>PEOPLE</text>

                <defs>
                  {edgeDefs.map((e, i) => {
                    const c = edgeColor(e);
                    const thickness = Math.max(1.5, Math.min(e.data.length * 1.8, 7));
                    return (
                      <marker key={`m${i}`} id={`a7-${i}`} markerWidth={8 / thickness} markerHeight={8 / thickness} refX={7 / thickness} refY={4 / thickness} orient="auto" markerUnits="strokeWidth" viewBox="0 0 8 8">
                        <path d="M0,0.5 L7,4 L0,7.5" fill={c} />
                      </marker>
                    );
                  })}
                </defs>

                {edgeDefs.map((e, i) => {
                  const c = edgeColor(e);
                  const svgPath = buildSvgPath(e.route);
                  const thickness = Math.max(1.5, Math.min(e.data.length * 1.8, 7));
                  const isHov = hovEdge === i;
                  const isConn = !selected || connE.includes(e);
                  const op = selected ? (isConn ? 0.75 : 0.05) : 0.3;
                  const finalOp = isHov ? 1 : op;
                  const isLabeled = selected && connE.includes(e) && !isHov;
                  const mp = midpoint(e.route);
                  const lx = mp.horiz ? mp.x : mp.x + 6;
                  const ly = mp.horiz ? mp.y - 6 : mp.y;
                  const anchor = mp.horiz ? "middle" : "start";
                  return (
                    <g key={`e${i}`}>
                      <path d={svgPath} fill="none" stroke="transparent" strokeWidth={thickness + 14}
                        style={{ cursor: "pointer" }}
                        onMouseEnter={() => setHovEdge(i)} onMouseLeave={() => setHovEdge(null)} />
                      <path d={svgPath} fill="none" stroke={c}
                        strokeWidth={isHov ? thickness + 1.5 : thickness}
                        opacity={finalOp} markerEnd={`url(#a7-${i})`}
                        strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: "none" }} />
                      {isLabeled && (
                        <text x={lx} y={ly} textAnchor={anchor} fontSize={8.5} fontWeight={500} fill={c} opacity={0.9}>
                          {e.data.map((d, di) => <tspan key={di} x={lx} dy={di === 0 ? 0 : 11}>{d}</tspan>)}
                        </text>
                      )}
                      {isHov && (
                        <g>
                          <rect x={mp.x - 80} y={mp.y - e.data.length * 8 - 18} width={160} height={e.data.length * 16 + 20} rx={6}
                            fill="#1E293B" stroke={c} strokeWidth={1} opacity={0.96} />
                          <text x={mp.x} y={mp.y - e.data.length * 8 - 4} textAnchor="middle" fill="#94A3B8" fontSize={8} fontWeight={600}>
                            {nm[e.from].label.replace("\n", " ")} → {nm[e.to].label.replace("\n", " ")}
                          </text>
                          {e.data.map((d, di) => (
                            <text key={di} x={mp.x} y={mp.y - e.data.length * 8 + 12 + di * 15} textAnchor="middle" fill="#E2E8F0" fontSize={10}>{d}</text>
                          ))}
                        </g>
                      )}
                    </g>
                  );
                })}

                {diagramNodes.map(n => {
                  const ts = typeStyles[n.type];
                  const active = !selected || connIds.has(n.id);
                  const isSel = selected === n.id;
                  const op = selected ? (active ? 1 : 0.12) : 1;
                  return (
                    <g key={n.id} style={{ cursor: "pointer", opacity: op }}
                      onClick={() => setSelected(n.id === selected ? null : n.id)}>
                      <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={7}
                        fill={isSel ? ts.selBg : ts.bg} stroke={ts.border} strokeWidth={isSel ? 2.5 : 1.5} />
                      <text x={n.x + n.w / 2} y={n.y + n.h / 2} textAnchor="middle" dominantBaseline="central"
                        fill={ts.text} fontSize={10.5} fontWeight={600}>
                        {n.label.split("\n").map((ln, li, arr) => (
                          <tspan key={li} x={n.x + n.w / 2} dy={li === 0 ? -(arr.length - 1) * 6.5 : 13}>{ln}</tspan>
                        ))}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Ownership hover button */}
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12, position: "relative" }}>
              <OwnershipHover />
            </div>

            {sel && (
              <div style={{ marginTop: 12, background: "#1E293B", borderRadius: 10, padding: 14, border: "1px solid #334155" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: "#F8FAFC", margin: 0 }}>
                    {sel.label.replace("\n", " ")}
                    <span style={{ fontSize: 11, fontWeight: 400, color: typeStyles[sel.type].border, marginLeft: 8 }}>
                      {sel.type.charAt(0).toUpperCase() + sel.type.slice(1)}
                    </span>
                  </h3>
                  <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "#64748B", cursor: "pointer", fontSize: 16 }}>×</button>
                </div>
                <div style={{ display: "flex", gap: 32, marginTop: 10, fontSize: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#67E8F9", fontWeight: 600, marginBottom: 4 }}>Receives from:</div>
                    {connE.filter(e => e.to === selected).length === 0 && <div style={{ color: "#475569", fontSize: 11 }}>None (source node)</div>}
                    {connE.filter(e => e.to === selected).map((e, i) => (
                      <div key={`in${i}`} style={{ padding: "2px 0", fontSize: 11 }}>
                        <span style={{ color: typeStyles[nm[e.from].type].border }}>← {nm[e.from].label.replace("\n", " ")}</span>
                        <span style={{ color: "#94A3B8" }}> — {e.data.join(", ")}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#A78BFA", fontWeight: 600, marginBottom: 4 }}>Feeds into:</div>
                    {connE.filter(e => e.from === selected).length === 0 && <div style={{ color: "#475569", fontSize: 11 }}>None (terminal node)</div>}
                    {connE.filter(e => e.from === selected).map((e, i) => (
                      <div key={`out${i}`} style={{ padding: "2px 0", fontSize: 11 }}>
                        <span style={{ color: typeStyles[nm[e.to].type].border }}>→ {nm[e.to].label.replace("\n", " ")}</span>
                        <span style={{ color: "#94A3B8" }}> — {e.data.join(", ")}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============ PAGE 4: LOOK-AHEAD ============ */}
        {page === "lookahead" && (
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "#F8FAFC", marginBottom: 4 }}>MLE Look-Ahead</h1>
            <p style={{ fontSize: 13, color: "#94A3B8", marginBottom: 20 }}>When do we estimate elements of our MLE work will be deployed?</p>
            <LookAheadPage />
          </div>
        )}
      </div>
    </div>
  );
}