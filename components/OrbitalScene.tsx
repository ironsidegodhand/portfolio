'use client';

import type { CSSProperties } from 'react';

const skills = [
  { label: 'Software', short: '01', x: 18, y: 31, color: 'acid' },
  { label: 'Web / UX', short: '02', x: 80, y: 22, color: 'orange' },
  { label: 'Construction', short: '03', x: 87, y: 68, color: 'purple' },
  { label: 'Customer success', short: '04', x: 64, y: 87, color: 'blue' },
  { label: 'CRM systems', short: '05', x: 25, y: 81, color: 'pink' },
  { label: 'Technical support', short: '06', x: 10, y: 60, color: 'yellow' },
];

export default function OrbitalScene() {
  return (
    <div className="skill-constellation" role="img" aria-label="Six skill areas orbiting a central systems thinking practice">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <radialGradient id="core-glow"><stop offset="0" stopColor="#c8f169" stopOpacity=".28" /><stop offset="1" stopColor="#c8f169" stopOpacity="0" /></radialGradient>
          <linearGradient id="orbit-line"><stop stopColor="#c8f169" stopOpacity=".45" /><stop offset="1" stopColor="#a48cff" stopOpacity=".08" /></linearGradient>
        </defs>
        <circle className="constellation-glow" cx="50" cy="50" r="34" fill="url(#core-glow)" />
        <ellipse className="orbit orbit-one" cx="50" cy="50" rx="37" ry="18" />
        <ellipse className="orbit orbit-two" cx="50" cy="50" rx="37" ry="18" transform="rotate(60 50 50)" />
        <ellipse className="orbit orbit-three" cx="50" cy="50" rx="37" ry="18" transform="rotate(-60 50 50)" />
        <path className="constellation-path" d="M18 31 L80 22 L87 68 L64 87 L25 81 L10 60 Z" />
        <circle className="core-ring" cx="50" cy="50" r="15" />
        <circle className="core-dot" cx="50" cy="50" r="5" />
        {skills.map((skill) => (
          <g className={`skill-node node-${skill.color}`} key={skill.label} style={{ '--node-x': `${skill.x}%`, '--node-y': `${skill.y}%` } as CSSProperties}>
            <circle className="node-halo" cx={skill.x} cy={skill.y} r="5.2" />
            <circle className="node-dot" cx={skill.x} cy={skill.y} r="1.7" />
          </g>
        ))}
      </svg>

      <div className="constellation-core">
        <span>MX</span>
        <strong>systems<br />thinking</strong>
      </div>

      {skills.map((skill) => (
        <div className={`skill-label label-${skill.color}`} style={{ left: skill.x > 50 ? `${skill.x - 3}%` : `${skill.x + 3}%`, top: `${skill.y - 5}%` }} key={skill.label}>
          <span>{skill.short}</span>{skill.label}
        </div>
      ))}
    </div>
  );
}
