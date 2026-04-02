import { useState } from "react";

const AI_COLORS = {
  ChatGPT: "#10a37f",
  Gemini: "#4285f4",
  Claude: "#c97e4e",
  Grok: "#1da1f2",
  Copilot: "#7a5af8",
  Perplexity: "#e84c8b",
};

const CATEGORIES = {
  "Most Versatile": ["ChatGPT", "Claude", "Gemini", "Grok"],
  "Best Coding": ["Claude", "ChatGPT", "Copilot", "Gemini"],
  "Best Writing": ["Claude", "ChatGPT", "Gemini", "Grok"],
  "Best Real-Time Info": ["Grok", "Perplexity", "Gemini", "ChatGPT"],
  "Best Free Tier": ["ChatGPT", "Gemini", "Claude", "Perplexity"],
  "Lowest Hallucination Rate": ["Perplexity", "Claude", "ChatGPT", "Gemini"],
  "Best for Google Users": ["Gemini", "ChatGPT", "Perplexity", "Claude"],
  "Best for Microsoft Users": ["Copilot", "ChatGPT", "Claude", "Gemini"],
  "Best Social Trends": ["Grok", "ChatGPT", "Gemini", "Perplexity"],
  "Best Research with Sources": ["Perplexity", "Gemini", "Claude", "ChatGPT"],
};

const MEDAL_EMOJIS = ["🥇", "🥈", "🥉", "4️⃣"];
const PLACE_LABELS = ["1st", "2nd", "3rd", "4th"];
const POINTS = [4, 3, 2, 1];
const BAR_HEIGHTS = [200, 155, 115, 80];

function computeScoreboard() {
  const scores = {};
  Object.values(CATEGORIES).forEach((ranking) => {
    ranking.forEach((ai, i) => {
      scores[ai] = (scores[ai] || 0) + POINTS[i];
    });
  });
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([ai, pts]) => ({ ai, pts }));
}

const SCOREBOARD = computeScoreboard();
const MAX_SCORE = SCOREBOARD[0].pts;

export default function AIRankingChart() {
  const categoryNames = Object.keys(CATEGORIES);
  const [selected, setSelected] = useState(categoryNames[0]);

  const ranking = CATEGORIES[selected];

  return (
    <div
      style={{
        background: "#0f0f13",
        minHeight: "100vh",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        color: "#e8e8f0",
        padding: "28px 20px 48px",
        boxSizing: "border-box",
      }}
    >
      {/* Title */}
      <h1
        style={{
          textAlign: "center",
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: 0.5,
          margin: "0 0 6px",
          background: "linear-gradient(90deg, #a78bfa, #60a5fa, #34d399)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        AI Model Rankings
      </h1>
      <p style={{ textAlign: "center", color: "#6b6b8a", margin: "0 0 28px", fontSize: 14 }}>
        Compare ChatGPT, Gemini, Claude, Grok, Copilot & Perplexity across 10 categories
      </p>

      {/* Category Buttons */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          justifyContent: "center",
          marginBottom: 36,
        }}
      >
        {categoryNames.map((cat) => {
          const active = cat === selected;
          return (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              style={{
                padding: "7px 14px",
                borderRadius: 20,
                border: active ? "2px solid #a78bfa" : "2px solid #2a2a3d",
                background: active ? "#1e1b4b" : "#16161f",
                color: active ? "#c4b5fd" : "#8888aa",
                fontWeight: active ? 600 : 400,
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Bar Chart */}
      <div
        style={{
          background: "#13131c",
          border: "1px solid #1e1e2e",
          borderRadius: 16,
          padding: "28px 24px 16px",
          marginBottom: 24,
          maxWidth: 720,
          margin: "0 auto 24px",
        }}
      >
        <h2 style={{ textAlign: "center", fontSize: 17, margin: "0 0 28px", color: "#d0d0f0" }}>
          {selected}
        </h2>

        {/* Bars */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            gap: 20,
            height: 230,
          }}
        >
          {ranking.map((ai, i) => {
            const color = AI_COLORS[ai];
            const height = BAR_HEIGHTS[i];
            return (
              <div
                key={ai}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  flex: 1,
                  maxWidth: 120,
                }}
              >
                {/* Medal */}
                <span style={{ fontSize: 22 }}>{MEDAL_EMOJIS[i]}</span>

                {/* Bar */}
                <div
                  style={{
                    width: "100%",
                    height,
                    background: `linear-gradient(180deg, ${color}cc, ${color}55)`,
                    border: `1px solid ${color}88`,
                    borderRadius: "8px 8px 4px 4px",
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    paddingTop: 10,
                    transition: "height 0.4s ease",
                    boxShadow: `0 0 18px ${color}33`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#fff",
                      textShadow: "0 1px 4px #0008",
                    }}
                  >
                    {PLACE_LABELS[i]}
                  </span>
                </div>

                {/* AI Name */}
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color,
                    textAlign: "center",
                    lineHeight: 1.2,
                  }}
                >
                  {ai}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ranked List */}
      <div
        style={{
          background: "#13131c",
          border: "1px solid #1e1e2e",
          borderRadius: 16,
          padding: "20px 24px",
          maxWidth: 720,
          margin: "0 auto 24px",
        }}
      >
        <h3 style={{ fontSize: 14, color: "#8888aa", margin: "0 0 14px", textTransform: "uppercase", letterSpacing: 1 }}>
          Placements — {selected}
        </h3>
        {ranking.map((ai, i) => {
          const color = AI_COLORS[ai];
          return (
            <div
              key={ai}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "10px 0",
                borderBottom: i < ranking.length - 1 ? "1px solid #1e1e2e" : "none",
              }}
            >
              {/* Badge */}
              <span
                style={{
                  background: `${color}22`,
                  border: `1px solid ${color}66`,
                  color,
                  borderRadius: 8,
                  padding: "3px 10px",
                  fontSize: 13,
                  fontWeight: 700,
                  minWidth: 48,
                  textAlign: "center",
                }}
              >
                {MEDAL_EMOJIS[i]} {PLACE_LABELS[i]}
              </span>

              {/* AI name */}
              <span style={{ fontSize: 15, fontWeight: 600, color: "#d8d8f0" }}>{ai}</span>

              {/* Points chip */}
              <span
                style={{
                  marginLeft: "auto",
                  fontSize: 12,
                  color: "#6b6b8a",
                }}
              >
                +{POINTS[i]} pts
              </span>
            </div>
          );
        })}
      </div>

      {/* Overall Scoreboard */}
      <div
        style={{
          background: "#13131c",
          border: "1px solid #1e1e2e",
          borderRadius: 16,
          padding: "20px 24px",
          maxWidth: 720,
          margin: "0 auto",
        }}
      >
        <h3
          style={{
            fontSize: 14,
            color: "#8888aa",
            margin: "0 0 18px",
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          Overall Scoreboard — All 10 Categories
        </h3>
        <p style={{ fontSize: 12, color: "#555570", margin: "0 0 16px" }}>
          Points: 1st = 4pts · 2nd = 3pts · 3rd = 2pts · 4th = 1pt
        </p>

        {SCOREBOARD.map(({ ai, pts }, i) => {
          const color = AI_COLORS[ai];
          const pct = (pts / MAX_SCORE) * 100;
          return (
            <div key={ai} style={{ marginBottom: 14 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 5,
                  fontSize: 13,
                }}
              >
                <span style={{ fontWeight: 600, color }}>
                  {i === 0 ? "🥇 " : i === 1 ? "🥈 " : i === 2 ? "🥉 " : ""}
                  {ai}
                </span>
                <span style={{ color: "#8888aa" }}>{pts} pts</span>
              </div>
              <div
                style={{
                  background: "#1e1e2e",
                  borderRadius: 6,
                  height: 10,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${color}, ${color}88)`,
                    borderRadius: 6,
                    boxShadow: `0 0 8px ${color}55`,
                    transition: "width 0.5s ease",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
