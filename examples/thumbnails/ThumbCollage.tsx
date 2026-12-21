import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {Bot} from './ThumbAgents';

const T = (size: number, color: string): React.CSSProperties => ({fontFamily: 'Changa', fontWeight: 800, fontSize: size, color, lineHeight: 1.1, whiteSpace: 'nowrap', direction: 'rtl'});
const EN = (size: number, color: string): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: 900, fontSize: size, color, letterSpacing: '-0.04em', whiteSpace: 'nowrap', direction: 'ltr'});
const Stk: React.FC<{x: number; y: number; r: number; bg?: string; children: React.ReactNode}> = ({x, y, r, bg = '#fff', children}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${r}deg)`, background: bg, border: '10px solid #fff', borderRadius: 40, boxShadow: '0 18px 0 rgba(0,0,0,0.16), 0 30px 60px rgba(0,0,0,0.25)'}}>{children}</div>
);
const Logo: React.FC<{x: number; y: number; s: number; r: number; slug: string; c?: string}> = ({x, y, s, r, slug, c = '#141414'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: s * 0.27, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${r}deg)`, boxShadow: '0 18px 0 rgba(0,0,0,0.16), 0 30px 60px rgba(0,0,0,0.25)'}}>
    <div style={{width: s * 0.64, height: s * 0.64, background: c, WebkitMaskImage: `url(${staticFile(`logos/${slug}.svg`)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}} />
  </div>
);
const Sc: React.FC<{x: number; y: number; s: number; children: React.ReactNode}> = ({x, y, s, children}) => <div style={{position: 'absolute', left: x, top: y, transform: `scale(${s})`, transformOrigin: '0 0'}}>{children}</div>;
const Title: React.FC<{l1: string; l2: string; pill: string; ink: string; top?: number}> = ({l1, l2, pill, ink, top = 270}) => (
  <div style={{position: 'absolute', right: 70, top, textAlign: 'right'}}>
    <div style={T(116, '#141414')}>{l1}</div>
    <div style={{display: 'inline-block', marginTop: 20, padding: '0 44px 16px', background: pill, borderRadius: 30, transform: 'rotate(-3deg)'}}><div style={T(160, ink)}>{l2}</div></div>
  </div>
);
const Bg: React.FC<{c: string; d: string}> = ({c, d}) => <><AbsoluteFill style={{background: c}} /><AbsoluteFill style={{backgroundImage: `radial-gradient(${d} 3px, transparent 3px)`, backgroundSize: '36px 36px'}} /></>;

export const CollageJapan: React.FC = () => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <Bg c="#FF6B6B" d="#F25555" />
    <Stk x={90} y={120} r={-7}><div style={{width: 470, height: 320, position: 'relative'}}><div style={{position: 'absolute', left: 140, top: 65, width: 190, height: 190, borderRadius: '50%', background: '#E0262F'}} /></div></Stk>
    <Logo x={520} y={330} s={230} r={10} slug="openai" />
    <Sc x={150} y={420} s={1.5}><Bot x={0} y={0} r={-10} /></Sc>
    <Stk x={470} y={780} r={-6} bg="#FFD84D"><div style={{padding: '10px 40px', ...EN(110, '#141414')}}>$64.6B</div></Stk>
    <Title l1="ژاپن به‌جای ساختن" l2="خرید!" pill="#141414" ink="#FFD84D" top={300} />
  </AbsoluteFill>
);

export const CollageCaptcha: React.FC = () => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <Bg c="#9EC5FF" d="#86B3F5" />
    <Stk x={80} y={110} r={-6}><div style={{display: 'flex', alignItems: 'center', gap: 30, padding: '36px 50px'}}><div style={{width: 110, height: 110, borderRadius: 18, border: '7px solid #C3C7D0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width={90} height={90} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#1FA85B" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></svg></div><div style={{fontFamily: 'Inter', fontWeight: 600, fontSize: 60, color: '#222'}}>I'm not a robot</div></div></Stk>
    <Stk x={130} y={470} r={5} bg="#fff"><div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 120px)', gap: 8, padding: 14}}>{Array.from({length: 9}, (_, i) => <div key={i} style={{width: 120, height: 120, borderRadius: 14, background: [1, 4, 7].includes(i) ? '#3B3F4C' : '#D7DCE6', position: 'relative'}}>{[1, 4, 7].includes(i) && <div style={{position: 'absolute', left: 44, top: 14, width: 32, height: 92, borderRadius: 12, background: '#141414', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around', padding: '4px 0'}}>{['#FF4D55', '#FFC83D', '#2FC28A'].map((c) => <div key={c} style={{width: 20, height: 20, borderRadius: '50%', background: c}} />)}</div>}</div>)}</div></Stk>
    <Logo x={560} y={760} s={190} r={-10} slug="google" c="#4285F4" />
    <Sc x={820} y={740} s={1.05}><Bot x={0} y={0} r={12} /></Sc>
    <Title l1="کپچا واقعاً از تو" l2="چی می‌خواد؟" pill="#1B3FD1" ink="#FFFFFF" top={300} />
  </AbsoluteFill>
);

export const CollageDeepSeek: React.FC = () => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <Bg c="#B8F2D6" d="#9FE6C3" />
    <Logo x={100} y={130} s={300} r={-8} slug="deepseek" c="#4D6BFE" />
    <Logo x={420} y={360} s={190} r={9} slug="openai" />
    <Stk x={110} y={520} r={-4} bg="#FF4D55"><div style={{padding: '16px 34px'}}><svg width={220} height={160} viewBox="0 0 220 160"><path d="M10 20 L80 60 L120 40 L200 140" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /><path d="M160 140 L205 145 L198 100" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></svg></div></Stk>
    <Stk x={470} y={780} r={6} bg="#141414"><div style={{padding: '10px 40px', ...EN(110, '#B8F2D6')}}>$6M</div></Stk>
    <Title l1="مدل ارزون چینی" l2="همه رو ترسوند!" pill="#4D6BFE" ink="#FFFFFF" top={300} />
  </AbsoluteFill>
);
