import { ImageResponse } from 'next/og';
import { LETTERS, MARK_WIDTH, NODE } from '@/components/brand/Logo';

export const alt = 'Moustapha Sambe — Data Engineering, Artificial Intelligence, Software Engineering';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 72, background: '#0d0e10', color: '#ece8df', position: 'relative' }}>
        <svg width="370" height="320" viewBox={`0 0 ${MARK_WIDTH} 256`} style={{ position: 'absolute', top: 72, right: 72 }}>
          <path fill="#ece8df" d={LETTERS} />
          <circle fill="#ff6a3d" cx={NODE.cx} cy={NODE.cy} r={NODE.r} />
        </svg>
        <div style={{ fontSize: 116, fontWeight: 700, lineHeight: 0.9, letterSpacing: -4, display: 'flex', flexDirection: 'column' }}>
          <span>Moustapha</span>
          <span>Sambe</span>
        </div>
        <div style={{ fontSize: 30, marginTop: 28, color: '#a29e95' }}>Data Engineering, Artificial Intelligence, Software Engineering</div>
      </div>
    ),
    size,
  );
}
