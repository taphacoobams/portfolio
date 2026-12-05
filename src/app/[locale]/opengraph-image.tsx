import { ImageResponse } from 'next/og';

export const alt = 'Moustapha Sambe — Data Engineering, Artificial Intelligence, Software Engineering';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OgImage() {
  const nodes = [
    [760, 170], [760, 300], [760, 430], [900, 120], [900, 250], [900, 380], [900, 510], [1040, 240], [1040, 390],
  ];
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 72, background: '#0d0e10', color: '#ece8df', position: 'relative' }}>
        <svg width="1200" height="630" style={{ position: 'absolute', inset: 0 }}>
          {nodes.slice(0, 3).flatMap(([x1, y1], i) =>
            nodes.slice(3, 7).map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i === 1 && j === 2 ? '#ff6a3d' : '#2b2f34'} strokeWidth="2" />),
          )}
          {nodes.slice(3, 7).flatMap(([x1, y1], i) =>
            nodes.slice(7).map(([x2, y2], j) => <line key={`b${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i === 2 && j === 1 ? '#ff6a3d' : '#2b2f34'} strokeWidth="2" />),
          )}
          {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i > 6 ? 12 : 8} fill={i > 6 ? '#ff6a3d' : '#6f6c66'} />)}
        </svg>
        <div style={{ fontSize: 116, fontWeight: 700, lineHeight: 0.9, letterSpacing: -4, display: 'flex', flexDirection: 'column' }}>
          <span>Moustapha</span>
          <span>Sambe</span>
        </div>
        <div style={{ fontSize: 30, marginTop: 28, color: '#a29e95' }}>Data Engineering · Artificial Intelligence · Software Engineering</div>
      </div>
    ),
    size,
  );
}
