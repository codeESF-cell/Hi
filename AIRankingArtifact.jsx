import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Cell, ResponsiveContainer, LabelList } from 'recharts';

const AI_COLORS = {
  ChatGPT: '#10a37f',
  Gemini: '#1a73e8',
  Claude: '#d97757',
  Grok: '#ffffff',
  Copilot: '#00a4ef',
  Perplexity: '#20b2aa'
};

const CATEGORIES = [
  { id: 'versatile', label: 'Most Versatile' },
  { id: 'coding', label: 'Best Coding' },
  { id: 'writing', label: 'Best Writing' },
  { id: 'realtime', label: 'Best Real-Time Info' },
  { id: 'free', label: 'Best Free Tier' },
  { id: 'hallucination', label: 'Lowest Hallucination' },
  { id: 'google', label: 'Best for Google Users' },
  { id: 'microsoft', label: 'Best for Microsoft Users' },
  { id: 'social', label: 'Best Social Trends' },
  { id: 'research', label: 'Best Research w/ Sources' }
];

const RANKINGS = {
  versatile: ['ChatGPT', 'Gemini', 'Claude', 'Copilot'],
  coding: ['Claude', 'ChatGPT', 'Copilot', 'Gemini'],
  writing: ['Claude', 'ChatGPT', 'Gemini', 'Grok'],
  realtime: ['Perplexity', 'Grok', 'ChatGPT', 'Gemini'],
  free: ['Gemini', 'ChatGPT', 'Copilot', 'Claude'],
  hallucination: ['Gemini', 'ChatGPT', 'Claude', 'Perplexity'],
  google: ['Gemini', 'ChatGPT', 'Perplexity', 'Claude'],
  microsoft: ['Copilot', 'ChatGPT', 'Claude', 'Gemini'],
  social: ['Grok', 'ChatGPT', 'Perplexity', 'Gemini'],
  research: ['Perplexity', 'ChatGPT', 'Gemini', 'Claude']
};

const MEDALS = ['🥇', '🥈', '🥉', '4️⃣'];

const AIRankingArtifact = () => {
  const [activeTab, setActiveTab] = useState('versatile');

  const chartData = useMemo(() => {
    return RANKINGS[activeTab].map((name, index) => ({
      name,
      score: 4 - index,
      medal: MEDALS[index],
      color: AI_COLORS[name]
    }));
  }, [activeTab]);

  const scoreboard = useMemo(() => {
    const scores = {};
    Object.values(RANKINGS).forEach(categoryRankings => {
      categoryRankings.forEach((name, index) => {
        scores[name] = (scores[name] || 0) + (4 - index);
      });
    });
    return Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .map(([name, score]) => ({ name, score }));
  }, []);

  const maxTotalScore = Math.max(...scoreboard.map(s => s.score));

  return (
    <div style={{ backgroundColor: '#0f0f13', color: '#fff', padding: '24px', borderRadius: '12px', fontFamily: 'sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>2026 AI Competitive Landscape</h2>

      {/* Category Buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px', justifyContent: 'center' }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: `1px solid ${activeTab === cat.id ? '#fff' : '#333'}`,
              backgroundColor: activeTab === cat.id ? '#333' : 'transparent',
              color: '#fff',
              cursor: 'pointer',
              transition: '0.2s'
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Bar Chart */}
      <div style={{ height: '300px', width: '100%', marginBottom: '24px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <XAxis dataKey="name" stroke="#888" />
            <YAxis hide domain={[0, 4.5]} />
            <Bar dataKey="score" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
              <LabelList dataKey="medal" position="top" style={{ fill: '#fff', fontSize: '24px' }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Ranked List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '40px' }}>
        {chartData.map((ai, i) => (
          <div key={ai.name} style={{ backgroundColor: '#1a1a20', padding: '12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '20px' }}>{ai.medal}</span>
            <span style={{ fontWeight: 'bold' }}>{ai.name}</span>
            <span style={{ marginLeft: 'auto', backgroundColor: ai.color, color: ai.name === 'Grok' ? '#000' : '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '12px' }}>
              Rank {i + 1}
            </span>
          </div>
        ))}
      </div>

      <hr style={{ borderColor: '#333', margin: '40px 0' }} />

      {/* Overall Scoreboard */}
      <h3 style={{ marginBottom: '20px' }}>Overall Scoreboard (Total Points)</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {scoreboard.map(ai => (
          <div key={ai.name}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '14px' }}>
              <span>{ai.name}</span>
              <span>{ai.score} pts</span>
            </div>
            <div style={{ height: '8px', backgroundColor: '#333', borderRadius: '4px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${(ai.score / maxTotalScore) * 100}%`,
                  backgroundColor: AI_COLORS[ai.name],
                  transition: 'width 1s ease-in-out'
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIRankingArtifact;
