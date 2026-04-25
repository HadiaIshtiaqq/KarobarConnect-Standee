// Shared primitives for KarobaarConnect standees
// Print size: 33in × 80in @ ~20 dpi display = 660 × 1600px

const STANDEE_W = 660;
const STANDEE_H = 1600;

// ─── Logo ────────────────────────────────────────────────────
function HexLogo({ size = 52, color = '#22C55E', strokeW = 3.2 }) {
  const s = size;
  return (
    <svg width={s} height={s} viewBox="0 0 64 64" style={{ display: 'block' }}>
      <polygon
        points="32,4 58,18 58,46 32,60 6,46 6,18"
        fill="none" stroke={color} strokeWidth={strokeW} strokeLinejoin="round"
      />
      <path
        d="M22 18 L22 46 M22 32 L38 18 M22 32 L42 46"
        fill="none" stroke={color} strokeWidth={strokeW} strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  );
}

function Wordmark({ size = 28, color = '#fff', logoColor = '#22C55E' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: size * 0.35 }}>
      <HexLogo size={size * 1.65} color={logoColor} />
      <div style={{ display: 'flex', alignItems: 'baseline', gap: size * 0.22 }}>
        <span style={{
          fontFamily: '"Space Grotesk", system-ui, sans-serif',
          fontWeight: 700, fontSize: size, letterSpacing: -0.8,
          color, lineHeight: 1,
        }}>karobaar</span>
        <span style={{
          fontFamily: '"Space Grotesk", system-ui, sans-serif',
          fontWeight: 300, fontSize: size, letterSpacing: -0.3,
          color, lineHeight: 1,
        }}>Connect</span>
      </div>
    </div>
  );
}

// ─── Fake QR ─────────────────────────────────────────────────
function FakeQR({ size = 160, dark = '#111', light = '#fff' }) {
  const cells = 25;
  const cell = size / cells;
  const rng = (x, y) => ((x * 73856093) ^ (y * 19349663)) % 100;
  const inFinder = (x, y) => (
    (x < 7 && y < 7) ||
    (x >= cells - 7 && y < 7) ||
    (x < 7 && y >= cells - 7)
  );
  const modules = [];
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      if (inFinder(x, y)) continue;
      if (rng(x, y) < 48) modules.push([x, y]);
    }
  }
  const Finder = ({ x, y }) => (
    <g>
      <rect x={x * cell} y={y * cell} width={cell * 7} height={cell * 7} fill={dark} />
      <rect x={(x + 1) * cell} y={(y + 1) * cell} width={cell * 5} height={cell * 5} fill={light} />
      <rect x={(x + 2) * cell} y={(y + 2) * cell} width={cell * 3} height={cell * 3} fill={dark} />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: 'block' }}>
      <rect width={size} height={size} fill={light} />
      <Finder x={0} y={0} />
      <Finder x={cells - 7} y={0} />
      <Finder x={0} y={cells - 7} />
      {modules.map(([x, y], i) => (
        <rect key={i} x={x * cell} y={y * cell} width={cell} height={cell} fill={dark} />
      ))}
    </svg>
  );
}

// ─── Phone mockup ────────────────────────────────────────────
function PhoneMockup({ children, width = 240, style = {} }) {
  const height = width * 2.05;
  return (
    <div style={{
      width, height, borderRadius: width * 0.14,
      background: '#0a0a0a', padding: width * 0.025,
      boxShadow: '0 20px 40px rgba(0,0,0,0.35), 0 4px 12px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.04)',
      position: 'relative', ...style,
    }}>
      <div style={{
        width: '100%', height: '100%', borderRadius: width * 0.11,
        background: '#fff', overflow: 'hidden', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
          width: width * 0.3, height: width * 0.035, background: '#0a0a0a',
          borderRadius: width * 0.02, zIndex: 10,
        }} />
        {children}
      </div>
    </div>
  );
}

// ─── Tablet mockup ───────────────────────────────────────────
function TabletMockup({ children, width = 340, style = {} }) {
  const height = width * 1.32;
  return (
    <div style={{
      width, height, borderRadius: 18,
      background: '#0a0a0a', padding: 10,
      boxShadow: '0 30px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)',
      position: 'relative', ...style,
    }}>
      <div style={{
        width: '100%', height: '100%', borderRadius: 10,
        background: '#fff', overflow: 'hidden', position: 'relative',
      }}>
        {children}
      </div>
    </div>
  );
}

Object.assign(window, {
  STANDEE_W, STANDEE_H, HexLogo, Wordmark, FakeQR, PhoneMockup, TabletMockup,
});
