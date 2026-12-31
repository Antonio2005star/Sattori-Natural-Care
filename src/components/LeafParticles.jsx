// Live drifting leaf particles — pure CSS animation, no libraries or JS loops.
// Each leaf falls down a full-height track, sways side to side and slowly spins.

const leafParticles = [
  { x: "4%", s: 1.25, tone: "sage", o: 0.48, t: 24, d: -3, sway: 1.4, tw: 4.5, r: 14, rev: false },
  { x: "12%", s: 0.85, tone: "gold", o: 0.52, t: 19, d: -11, sway: 1, tw: 3.6, r: 11, rev: true },
  { x: "21%", s: 1.4, tone: "forest", o: 0.34, t: 28, d: -17, sway: 1.8, tw: 5.2, r: 17, rev: false },
  { x: "30%", s: 0.75, tone: "gold", o: 0.55, t: 16, d: -6, sway: 0.9, tw: 3.2, r: 9, rev: false },
  { x: "39%", s: 1.15, tone: "sage", o: 0.48, t: 22, d: -19, sway: 1.5, tw: 4.8, r: 13, rev: true },
  { x: "48%", s: 0.8, tone: "gold", o: 0.52, t: 18, d: -2, sway: 1.1, tw: 3.8, r: 10, rev: false },
  { x: "57%", s: 1.35, tone: "forest", o: 0.3, t: 27, d: -14, sway: 1.7, tw: 5.4, r: 16, rev: true },
  { x: "66%", s: 0.95, tone: "sage", o: 0.5, t: 20, d: -8, sway: 1.2, tw: 4, r: 12, rev: false },
  { x: "74%", s: 1.2, tone: "gold", o: 0.46, t: 25, d: -21, sway: 1.6, tw: 4.6, r: 15, rev: true },
  { x: "82%", s: 0.8, tone: "forest", o: 0.32, t: 21, d: -5, sway: 1, tw: 3.4, r: 11, rev: false },
  { x: "90%", s: 1.1, tone: "sage", o: 0.46, t: 23, d: -16, sway: 1.3, tw: 4.2, r: 14, rev: true },
  { x: "96%", s: 0.75, tone: "gold", o: 0.54, t: 17, d: -9, sway: 0.8, tw: 3, r: 9, rev: false },
];

function LeafIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
    >
      <path
        d="M12 2C18.2 6.2 20.8 12.6 12 22 3.2 12.6 5.8 6.2 12 2Z"
        fill="currentColor"
      />
      <path
        d="M12 5.5V19.5"
        stroke="#FBF9F5"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M12 10.5 8.6 8.6M12 13.8 15.4 11.8"
        stroke="#FBF9F5"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}

export default function LeafParticles({ className = "", count = 12 }) {
  return (
    <div
      className={`leaf-particles ${className}`.trim()}
      aria-hidden="true"
    >
      {leafParticles.slice(0, count).map((p, i) => (
        <span
          key={i}
          className={`leaf-particle is-${p.tone}${p.rev ? " is-rev" : ""}`}
          style={{
            "--x": p.x,
            "--s": `${p.s}rem`,
            "--o": p.o,
            "--t": `${p.t}s`,
            "--d": `${p.d}s`,
            "--sway": `${p.sway}rem`,
            "--tw": `${p.tw}s`,
            "--r": `${p.r}s`,
          }}
        >
          <span className="leaf-particle-sway">
            <span className="leaf-particle-leaf">
              <LeafIcon />
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
