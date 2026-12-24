// Hand-drawn SVG artwork. No image files needed.

export function Tree({ className = "" }: { className?: string }) {
  const bulbs = [[100,62],[82,92],[120,100],[68,130],[104,138],[138,132],[52,172],[92,178],[130,170],[154,176]];
  const colors = ["#ffd166", "#ff5a5f", "#7bdff2", "#fff3d6"];
  return (
    <svg viewBox="0 0 200 240" className={className} aria-hidden="true">
      <rect x="88" y="196" width="24" height="30" rx="4" fill="#7a4a2b" />
      <path d="M100 30 L145 100 H125 L168 152 H145 L185 202 H15 L55 152 H32 L75 100 H55 Z" fill="#1f6b45" />
      <path d="M100 30 L145 100 H125 L168 152 H145 L185 202 H100 Z" fill="#175536" />
      <path d="M45 160 Q100 185 150 145 M62 118 Q105 135 135 100" stroke="#e8b84a" strokeWidth="3" fill="none" />
      {bulbs.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={colors[i % 4]} className="twinkle" style={{ animationDelay: `${i * 0.23}s` }} />
      ))}
      <path d="M100 6l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#ffd166" className="glow" />
      <ellipse cx="100" cy="228" rx="80" ry="9" fill="#ffffff" opacity=".85" />
    </svg>
  );
}

export function Sleigh({ className = "" }: { className?: string }) {
  const deer = (x: number, i: number) => (
    <g transform={`translate(${x} 20)`} key={x}>
      <g className="bob" style={{ animationDelay: `${i * 0.2}s` }}>
        <ellipse cx="30" cy="34" rx="22" ry="11" fill="#a86b3c" />
        <path d="M46 30 L56 14" stroke="#a86b3c" strokeWidth="9" strokeLinecap="round" />
        <ellipse cx="60" cy="13" rx="10" ry="7" fill="#a86b3c" />
        <circle cx="69" cy="14" r="3.5" fill={i === 2 ? "#ff3b3b" : "#3b2416"} />
        <path d="M57 7l-4-12m2 6l-8-3m13 9l4-12m-2 6l8-4" stroke="#e8c79a" strokeWidth="2" fill="none" />
        <path d="M16 42l-10 14m20-12l-2 15m18-15l9 13m-1-17l15 7" stroke="#8a532c" strokeWidth="4" strokeLinecap="round" />
      </g>
    </g>
  );
  return (
    <svg viewBox="0 -5 380 100" className={className} aria-hidden="true">
      <path d="M90 50 Q160 70 330 48" stroke="#e8b84a" strokeWidth="2" fill="none" />
      {[140, 215, 290].map(deer)}
      <path d="M8 48 H88 Q96 48 92 62 Q86 76 66 76 H30 Q10 76 8 48Z" fill="#c1121f" />
      <path d="M14 84 H86 Q102 84 100 70 M30 76v8 M66 76v8" stroke="#ffd166" strokeWidth="4" fill="none" />
      <ellipse cx="26" cy="40" rx="17" ry="16" fill="#8a5a2b" />
      <circle cx="56" cy="40" r="17" fill="#d62828" />
      <circle cx="60" cy="20" r="11" fill="#f5c6a5" />
      <path d="M49 24 Q60 46 72 24 Q60 32 49 24Z" fill="#fff" />
      <path d="M48 16 Q58 -6 76 10 L72 16Z" fill="#d62828" />
      <rect x="47" y="13" width="27" height="5" rx="2.5" fill="#fff" />
      <circle cx="77" cy="11" r="4" fill="#fff" />
    </svg>
  );
}

export function Snowman({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 140" className={className} aria-hidden="true">
      <circle cx="50" cy="104" r="34" fill="#f8fbff" />
      <circle cx="50" cy="55" r="24" fill="#fff" />
      <rect x="31" y="10" width="38" height="24" rx="3" fill="#20242e" />
      <rect x="22" y="31" width="56" height="6" rx="3" fill="#20242e" />
      <rect x="31" y="25" width="38" height="6" fill="#c1121f" />
      <circle cx="42" cy="50" r="3" fill="#222" /><circle cx="58" cy="50" r="3" fill="#222" />
      <path d="M50 57l22 5-22 4z" fill="#f77f00" />
      <path d="M28 74q22 12 44 0l2 9q-24 13-48 0z M62 80l8 26-10 2-6-26z" fill="#c1121f" />
      <circle cx="50" cy="98" r="3" fill="#222" /><circle cx="50" cy="112" r="3" fill="#222" />
      <path d="M20 92L0 72m8 8l-8 3M80 92l20-22m-8 9l9 2" stroke="#7a4a2b" strokeWidth="3" />
    </svg>
  );
}

export function GiftBox({ open = false, color = "#c1121f", ribbon = "#ffd166", className = "" }: { open?: boolean; color?: string; ribbon?: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`gift ${open ? "is-open" : ""} ${className}`} style={{ overflow: "visible" }} aria-hidden="true">
      <ellipse className="gift-light" cx="100" cy="88" rx="70" ry="60" fill="#ffe9a8" />
      <g className="gift-body">
        <rect x="35" y="90" width="130" height="95" rx="8" fill={color} />
        <rect x="100" y="90" width="65" height="95" rx="8" fill="#000" opacity=".12" />
        <rect x="88" y="90" width="24" height="95" fill={ribbon} />
      </g>
      <g className="gift-lid">
        <rect x="26" y="66" width="148" height="30" rx="7" fill={color} />
        <rect x="88" y="66" width="24" height="30" fill={ribbon} />
        <path className="gift-bow" d="M100 66C70 20 30 50 66 64Z M100 66c30-46 70-16 34-2Z" fill={ribbon} stroke={ribbon} strokeWidth="6" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function Fireplace({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Crackling fireplace with stockings">
      <rect x="10" y="40" width="220" height="155" fill="#8c3b2e" />
      <path d="M10 70h220M10 100h220M10 130h220M10 160h220M50 40v30M130 40v30M200 40v30M30 70v30M210 70v30M30 130v30M210 130v30" stroke="#5f261e" strokeWidth="2" />
      <rect x="0" y="28" width="240" height="16" rx="3" fill="#5a3520" />
      <path d="M55 195V115Q120 60 185 115V195Z" fill="#160b08" />
      <g>
        {[["#e5531a", "M80 182Q70 140 100 112Q98 140 118 130Q115 100 135 88Q132 125 155 132Q175 155 158 182Z"],
          ["#ff9f1c", "M92 182Q85 155 108 138Q110 160 124 142Q122 128 134 120Q136 145 147 155Q156 170 146 182Z"],
          ["#ffe066", "M106 182Q100 165 120 148Q122 162 132 158Q146 172 134 182Z"]].map(([c, d], i) => (
          <path key={i} d={d} fill={c} className="flame" style={{ animationDelay: `${i * 0.17}s` }} />
        ))}
      </g>
      <path d="M75 186l90-6M75 180l90 7" stroke="#6b3f22" strokeWidth="9" strokeLinecap="round" />
      {[28, 184].map((x, i) => (
        <g key={x} transform={`translate(${x} 44)`}>
          <path d="M4 8h20v30q14 6 8 16-6 8-18 2-10-4-10-14z" fill={i ? "#1f6b45" : "#c1121f"} />
          <rect x="2" y="2" width="24" height="10" rx="3" fill="#fff" />
        </g>
      ))}
    </svg>
  );
}
