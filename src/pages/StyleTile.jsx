import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Tajawal:wght@300;400;500;700;800&display=swap';

const tokens = {
  bg: '#FFFFFF',
  ink: '#0A0A0A',
  inkSoft: '#3F3F3F',
  muted: '#6B6B6B',
  border: '#EAEAE7',
  primary: '#1a6a9a',
  primaryDark: '#145580',
  primarySoft: '#dbe9f0',
  accent: '#f5a623',
  accentDark: '#d9901a',
  dark: '#1a3a4a',
  tintTeal: '#EEF4F7',
  tintAmber: '#FCF5E8',
  tintNeutral: '#F5F5F2',
};

const fonts = {
  display: '"Geist", "Inter", system-ui, sans-serif',
  body: '"Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
  arabic: '"Tajawal", "Cairo", system-ui, sans-serif',
};

const ease = [0.21, 1.02, 0.73, 1];

// ─── Brand mark — animated SVG of the Shafrah { </> } logo ──────────────

const ShafrahMark = ({ size = 96, mountAnimate = true, delay = 0 }) => {
  const motionState = mountAnimate
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true } };

  const stroke = {
    hidden: { pathLength: 0, opacity: 0 },
    show: { pathLength: 1, opacity: 1 },
  };

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      {...motionState}
    >
      {/* Left curly brace { */}
      <motion.path
        d="M25 20 Q15 20 15 30 L15 42 Q15 50 8 50 Q15 50 15 58 L15 70 Q15 80 25 80"
        fill="none" stroke={tokens.primary} strokeWidth="6" strokeLinecap="round"
        variants={stroke} transition={{ duration: 1.1, ease, delay: 0.05 + delay }}
      />
      {/* Right curly brace } */}
      <motion.path
        d="M75 20 Q85 20 85 30 L85 42 Q85 50 92 50 Q85 50 85 58 L85 70 Q85 80 75 80"
        fill="none" stroke={tokens.primary} strokeWidth="6" strokeLinecap="round"
        variants={stroke} transition={{ duration: 1.1, ease, delay: 0.05 + delay }}
      />
      {/* Left angle bracket < */}
      <motion.path
        d="M38 35 L28 50 L38 65"
        fill="none" stroke={tokens.accent} strokeWidth="5"
        strokeLinecap="round" strokeLinejoin="round"
        variants={stroke} transition={{ duration: 0.7, ease, delay: 0.6 + delay }}
      />
      {/* Slash / */}
      <motion.path
        d="M45 65 L55 35"
        fill="none" stroke={tokens.dark} strokeWidth="5" strokeLinecap="round"
        variants={stroke} transition={{ duration: 0.55, ease, delay: 0.85 + delay }}
      />
      {/* Right angle bracket > */}
      <motion.path
        d="M62 35 L72 50 L62 65"
        fill="none" stroke={tokens.accent} strokeWidth="5"
        strokeLinecap="round" strokeLinejoin="round"
        variants={stroke} transition={{ duration: 0.7, ease, delay: 0.6 + delay }}
      />
    </motion.svg>
  );
};

// Hero visual — constellation: brand mark at center, 4 service tiles orbiting
const HeroVisual = () => {
  // Satellite positions (% from container, center of tile)
  const sats = {
    web:    { top: '4%',  left: '50%' },
    mobile: { top: '38%', left: '88%' },
    soft:   { top: '88%', left: '52%' },
    design: { top: '40%', left: '10%' },
  };

  return (
    <div style={{
      position: 'relative', width: '100%', aspectRatio: '1',
      maxWidth: 520, margin: '0 auto',
    }}>
      {/* Ambient glow backdrop */}
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.06, 1], opacity: [0.7, 0.9, 0.7] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', inset: '12%', borderRadius: '50%',
          background: `radial-gradient(circle, ${tokens.primary}33 0%, ${tokens.accent}14 50%, transparent 75%)`,
          filter: 'blur(20px)',
        }}
      />

      {/* Orbital rings (dotted SVG circles) */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      >
        <motion.circle
          cx="50" cy="50" r="36"
          fill="none" stroke={tokens.primary} strokeOpacity="0.18"
          strokeWidth="0.3" strokeDasharray="0.8 1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease, delay: 0.6 }}
        />
        <motion.circle
          cx="50" cy="50" r="44"
          fill="none" stroke={tokens.accent} strokeOpacity="0.14"
          strokeWidth="0.3" strokeDasharray="0.6 2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease, delay: 0.8 }}
        />
      </svg>

      {/* Connection lines from center to each satellite */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      >
        {[
          { x: 50, y: 14 },   // web (top)
          { x: 84, y: 46 },   // mobile (right)
          { x: 52, y: 80 },   // soft (bottom)
          { x: 18, y: 48 },   // design (left)
        ].map((pt, i) => (
          <motion.line
            key={i}
            x1="50" y1="50" x2={pt.x} y2={pt.y}
            stroke={tokens.primary} strokeOpacity="0.18"
            strokeWidth="0.3" strokeDasharray="1 1.4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease, delay: 1.4 + i * 0.1 }}
          />
        ))}
      </svg>

      {/* SATELLITE: Web — browser/laptop frame (top) */}
      <Satellite top={sats.web.top} left={sats.web.left} delay={1.7} drift={4} dur={7} rotate={-6}>
        <div style={{
          width: 132, height: 86, background: '#fff', borderRadius: 10,
          border: `1px solid ${tokens.border}`,
          boxShadow: `0 10px 24px rgba(10,10,10,0.08)`,
          overflow: 'hidden', display: 'flex', flexDirection: 'column',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 4, padding: '6px 8px',
            background: tokens.tintTeal, borderBottom: `1px solid ${tokens.border}`,
          }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#E8C5C5' }} />
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#EFD9A8' }} />
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#C2DCC8' }} />
            <div style={{ flex: 1, height: 8, background: '#fff', borderRadius: 3, marginLeft: 6 }} />
          </div>
          <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ height: 8, width: '70%', background: tokens.primary, opacity: 0.9, borderRadius: 2 }} />
            <div style={{ height: 4, width: '90%', background: tokens.border, borderRadius: 2 }} />
            <div style={{ height: 4, width: '60%', background: tokens.border, borderRadius: 2 }} />
            <div style={{ display: 'flex', gap: 4, marginTop: 2 }}>
              <div style={{ height: 12, width: 28, background: tokens.ink, borderRadius: 3 }} />
              <div style={{ height: 12, width: 28, background: '#fff', border: `1px solid ${tokens.border}`, borderRadius: 3 }} />
            </div>
          </div>
        </div>
      </Satellite>

      {/* SATELLITE: Mobile — phone frame (right) */}
      <Satellite top={sats.mobile.top} left={sats.mobile.left} delay={1.85} drift={5} dur={8} rotate={8}>
        <div style={{
          width: 64, height: 116, background: '#fff', borderRadius: 14,
          border: `1px solid ${tokens.border}`,
          boxShadow: `0 10px 24px rgba(10,10,10,0.1)`,
          overflow: 'hidden', position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)',
            width: 22, height: 4, background: tokens.ink, borderRadius: 999,
          }} />
          <div style={{ padding: '18px 8px 8px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{
              width: 24, height: 24, borderRadius: '50%',
              background: tokens.accent, alignSelf: 'center',
              boxShadow: `0 0 0 3px ${tokens.tintAmber}`,
            }} />
            <div style={{ height: 4, width: '80%', background: tokens.border, borderRadius: 2, alignSelf: 'center' }} />
            <div style={{ height: 3, width: '60%', background: tokens.border, borderRadius: 2, alignSelf: 'center' }} />
            <div style={{
              height: 22, background: tokens.tintTeal, borderRadius: 4, marginTop: 4,
              border: `1px solid ${tokens.primary}26`,
            }} />
            <div style={{
              height: 22, background: tokens.tintAmber, borderRadius: 4,
              border: `1px solid ${tokens.accent}26`,
            }} />
          </div>
        </div>
      </Satellite>

      {/* SATELLITE: Software — dashboard tile (bottom) */}
      <Satellite top={sats.soft.top} left={sats.soft.left} delay={2.0} drift={6} dur={9} rotate={4}>
        <div style={{
          width: 124, height: 80, background: '#fff', borderRadius: 10,
          border: `1px solid ${tokens.border}`,
          boxShadow: `0 10px 24px rgba(10,10,10,0.08)`,
          padding: 10, display: 'flex', flexDirection: 'column', gap: 6,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ height: 6, width: 40, background: tokens.ink, borderRadius: 2 }} />
            <div style={{ height: 6, width: 16, background: tokens.primary, borderRadius: 2 }} />
          </div>
          {/* Mini bar chart */}
          <div style={{
            display: 'flex', alignItems: 'flex-end', gap: 4,
            height: 36, paddingTop: 4,
          }}>
            {[40, 70, 55, 85, 65, 95].map((h, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.6, ease, delay: 2.4 + i * 0.06 }}
                style={{
                  width: 10, height: `${h}%`,
                  background: i % 2 === 0 ? tokens.primary : tokens.accent,
                  opacity: i % 2 === 0 ? 0.85 : 0.7,
                  borderRadius: 2, transformOrigin: 'bottom',
                }}
              />
            ))}
          </div>
          <div style={{ height: 3, width: '100%', background: tokens.border, borderRadius: 2 }} />
        </div>
      </Satellite>

      {/* SATELLITE: Design — palette tile (left) */}
      <Satellite top={sats.design.top} left={sats.design.left} delay={2.15} drift={4} dur={7} rotate={-8}>
        <div style={{
          width: 96, height: 80, background: '#fff', borderRadius: 10,
          border: `1px solid ${tokens.border}`,
          boxShadow: `0 10px 24px rgba(10,10,10,0.08)`,
          padding: 10, display: 'flex', flexDirection: 'column', gap: 5,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              border: `2px solid ${tokens.primary}`,
            }} />
            <div style={{ height: 4, width: 36, background: tokens.ink, borderRadius: 2 }} />
          </div>
          {/* Color swatches */}
          <div style={{ display: 'flex', gap: 3 }}>
            <div style={{ flex: 1, height: 18, background: tokens.primary, borderRadius: 3 }} />
            <div style={{ flex: 1, height: 18, background: tokens.accent, borderRadius: 3 }} />
            <div style={{ flex: 1, height: 18, background: tokens.dark, borderRadius: 3 }} />
            <div style={{ flex: 1, height: 18, background: tokens.tintNeutral, borderRadius: 3, border: `1px solid ${tokens.border}` }} />
          </div>
          <div style={{ height: 3, width: '85%', background: tokens.border, borderRadius: 2 }} />
          <div style={{ height: 3, width: '60%', background: tokens.border, borderRadius: 2 }} />
        </div>
      </Satellite>

      {/* CENTER: brand mark card — focal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.2 }}
        style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 144, height: 144, borderRadius: '50%',
          background: '#fff',
          border: `1px solid ${tokens.border}`,
          boxShadow: `
            0 24px 60px rgba(10,10,10,0.10),
            0 0 0 8px rgba(255,255,255,0.6),
            0 0 0 9px ${tokens.primary}1A
          `,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <ShafrahMark size={92} mountAnimate delay={0.6} />
      </motion.div>

      {/* Tiny floating accent dots */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -10, 0], x: [0, 4, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '22%', right: '24%',
          width: 8, height: 8, borderRadius: '50%',
          background: tokens.accent, opacity: 0.7,
        }}
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        style={{
          position: 'absolute', bottom: '20%', left: '24%',
          width: 6, height: 6, borderRadius: '50%',
          background: tokens.primary, opacity: 0.6,
        }}
      />
    </div>
  );
};

// Browser frame (for web project cards)
const BrowserFrame = ({ url, tint, children }) => (
  <div style={{
    width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
    background: '#fff',
  }}>
    <div style={{
      display: 'flex', alignItems: 'center', gap: 6,
      padding: '8px 12px', borderBottom: `1px solid ${tokens.border}`,
      background: '#fff',
    }}>
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#F0CFCF' }} />
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#F2DDB1' }} />
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#C8E0D0' }} />
      <div style={{
        flex: 1, marginLeft: 8, padding: '3px 10px',
        background: tokens.tintNeutral, borderRadius: 4,
        fontFamily: fonts.mono, fontSize: 10, color: tokens.muted,
        letterSpacing: '0.02em',
      }}>
        {url || 'in-development'}
      </div>
    </div>
    <div style={{
      flex: 1, background: tint, position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
    }}>
      {children}
    </div>
  </div>
);

// Phone frame (for mobile project cards) — landscape composition with a tilted phone
const PhoneFrame = ({ tint, accent, children }) => (
  <div style={{
    width: '100%', height: '100%', position: 'relative',
    background: tint, overflow: 'hidden',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    {/* ambient accent blob behind phone */}
    <div aria-hidden style={{
      position: 'absolute', top: '20%', left: '15%',
      width: 110, height: 110, borderRadius: '50%',
      background: `radial-gradient(circle, ${accent}26 0%, transparent 70%)`,
      filter: 'blur(8px)',
    }} />
    <div aria-hidden style={{
      position: 'absolute', bottom: '15%', right: '15%',
      width: 80, height: 80, borderRadius: '50%',
      background: `radial-gradient(circle, ${tokens.accent}1F 0%, transparent 70%)`,
      filter: 'blur(8px)',
    }} />

    {/* tilted phone */}
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: -14 }}
      whileInView={{ opacity: 1, y: 0, rotate: -8 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.9, ease, delay: 0.15 }}
      style={{
        width: 130, height: 230, borderRadius: 22,
        background: '#fff',
        border: `2px solid ${tokens.ink}`,
        boxShadow: `0 20px 50px rgba(10,10,10,0.18)`,
        padding: 6, position: 'relative', flexShrink: 0,
      }}
    >
      {/* notch */}
      <div style={{
        position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
        width: 38, height: 5, background: tokens.ink, borderRadius: 999, zIndex: 2,
      }} />
      {/* screen */}
      <div style={{
        width: '100%', height: '100%', borderRadius: 16,
        background: tint, padding: 12, paddingTop: 22,
        display: 'flex', flexDirection: 'column', gap: 6,
        overflow: 'hidden',
      }}>
        {children}
      </div>
    </motion.div>
  </div>
);

// ─── Services row visuals — one unique mockup per service ───────────────

// Web Development — cascading stack of 3 browser windows
const WebStackVisual = () => (
  <div style={{
    position: 'relative', width: '100%', minHeight: 360,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    {/* Soft backdrop glow */}
    <div aria-hidden style={{
      position: 'absolute', inset: '8%', borderRadius: '50%',
      background: `radial-gradient(circle, ${tokens.primary}1F 0%, transparent 60%)`,
      filter: 'blur(20px)',
    }} />
    {[0, 1, 2].map((i) => {
      const offsetX = (i - 1) * 26;
      const offsetY = i * 18;
      const tints = [tokens.tintAmber, tokens.tintNeutral, '#fff'];
      const isFront = i === 2;
      return (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30, x: -16, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.12 }}
          style={{
            position: 'absolute',
            top: `calc(50% - 100px + ${offsetY}px)`,
            left: `calc(50% - 130px + ${offsetX}px)`,
            width: 260, height: 180, background: '#fff',
            borderRadius: 12, border: `1px solid ${tokens.border}`,
            boxShadow: isFront
              ? `0 24px 60px rgba(10,10,10,0.16), 0 0 0 1px ${tokens.primary}14`
              : `0 12px 30px rgba(10,10,10,0.08)`,
            overflow: 'hidden', display: 'flex', flexDirection: 'column',
            zIndex: i,
          }}
        >
          {/* Chrome */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            padding: '8px 12px', background: tints[i],
            borderBottom: `1px solid ${tokens.border}`,
          }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#E8C5C5' }} />
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#EFD9A8' }} />
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C2DCC8' }} />
            {isFront && (
              <div style={{
                flex: 1, marginLeft: 8, padding: '2px 8px',
                background: '#fff', borderRadius: 3,
                fontFamily: fonts.mono, fontSize: 9, color: tokens.muted,
              }}>
                client.qa
              </div>
            )}
          </div>
          {/* Body */}
          <div style={{ flex: 1, padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{
              height: 14, width: '70%',
              background: isFront ? tokens.primary : tokens.border,
              opacity: isFront ? 0.95 : 1, borderRadius: 3,
            }} />
            <div style={{ height: 5, width: '90%', background: tokens.border, borderRadius: 2 }} />
            <div style={{ height: 5, width: '75%', background: tokens.border, borderRadius: 2 }} />
            <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
              <div style={{
                height: 22, width: 60,
                background: isFront ? tokens.ink : tokens.border,
                borderRadius: 5,
              }} />
              <div style={{
                height: 22, width: 60, background: '#fff',
                border: `1px solid ${tokens.border}`, borderRadius: 5,
              }} />
            </div>
          </div>
        </motion.div>
      );
    })}
  </div>
);

// Mobile apps — two phones overlapping at angles
const DualPhonesVisual = () => (
  <div style={{
    position: 'relative', width: '100%', minHeight: 360,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    {/* Soft amber backdrop glow */}
    <div aria-hidden style={{
      position: 'absolute', inset: '15%', borderRadius: '50%',
      background: `radial-gradient(circle, ${tokens.accent}1F 0%, transparent 60%)`,
      filter: 'blur(20px)',
    }} />

    {/* Back phone — tilted +12 */}
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 18 }}
      whileInView={{ opacity: 1, y: 0, rotate: 12 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.9, ease, delay: 0.15 }}
      style={{
        position: 'absolute', left: 'calc(50% - 30px)', top: 'calc(50% - 130px)',
        width: 130, height: 240, background: '#fff',
        border: `2px solid ${tokens.ink}`, borderRadius: 22,
        boxShadow: `0 14px 36px rgba(10,10,10,0.14)`,
        padding: 6, paddingTop: 22, zIndex: 1,
      }}
    >
      <div style={{
        position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
        width: 38, height: 5, background: tokens.ink, borderRadius: 999,
      }} />
      <div style={{
        width: '100%', height: '100%', borderRadius: 16,
        background: tokens.tintAmber, padding: 10, paddingTop: 14,
        display: 'flex', flexDirection: 'column', gap: 6, overflow: 'hidden',
      }}>
        <div style={{ height: 8, width: '50%', background: tokens.ink, borderRadius: 2 }} />
        {/* Feed-style rows */}
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{
            height: 28, background: '#fff', borderRadius: 4,
            border: `1px solid ${tokens.accent}1F`,
            display: 'flex', alignItems: 'center', padding: 4, gap: 5,
          }}>
            <div style={{
              width: 18, height: 18, borderRadius: '50%',
              background: i % 2 ? tokens.accent : tokens.primary, opacity: 0.7,
            }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div style={{ height: 3, width: '70%', background: tokens.border, borderRadius: 2 }} />
              <div style={{ height: 2, width: '50%', background: tokens.border, borderRadius: 2 }} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>

    {/* Front phone — tilted -8 */}
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: -16 }}
      whileInView={{ opacity: 1, y: 0, rotate: -8 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.9, ease, delay: 0.3 }}
      style={{
        position: 'absolute', right: 'calc(50% - 30px)', top: 'calc(50% - 140px)',
        width: 140, height: 256, background: '#fff',
        border: `2px solid ${tokens.ink}`, borderRadius: 24,
        boxShadow: `0 22px 56px rgba(10,10,10,0.2)`,
        padding: 6, paddingTop: 22, zIndex: 2,
      }}
    >
      <div style={{
        position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
        width: 40, height: 5, background: tokens.ink, borderRadius: 999,
      }} />
      <div style={{
        width: '100%', height: '100%', borderRadius: 18,
        background: tokens.tintTeal, padding: 12, paddingTop: 16,
        display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden',
      }}>
        {/* Avatar + name */}
        <div style={{
          width: 42, height: 42, borderRadius: '50%',
          background: tokens.primary, alignSelf: 'center', marginTop: 4,
          boxShadow: `0 0 0 3px ${tokens.tintTeal}, 0 0 0 4px ${tokens.primary}26`,
        }} />
        <div style={{
          height: 5, width: '60%', background: tokens.ink,
          borderRadius: 2, alignSelf: 'center',
        }} />
        <div style={{
          height: 4, width: '40%', background: tokens.border,
          borderRadius: 2, alignSelf: 'center',
        }} />
        {/* Stats row */}
        <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{
              flex: 1, padding: '6px 4px', background: '#fff',
              borderRadius: 4, border: `1px solid ${tokens.primary}1F`,
              display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center',
            }}>
              <div style={{ height: 6, width: 14, background: tokens.primary, borderRadius: 1 }} />
              <div style={{ height: 3, width: 18, background: tokens.border, borderRadius: 1 }} />
            </div>
          ))}
        </div>
        {/* CTA */}
        <div style={{
          marginTop: 'auto', height: 32, borderRadius: 6,
          background: tokens.primary,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ height: 4, width: 50, background: '#fff', opacity: 0.9, borderRadius: 2 }} />
        </div>
      </div>
    </motion.div>
  </div>
);

// Custom software — admin dashboard mockup
const DashboardVisual = () => (
  <div style={{
    position: 'relative', width: '100%', minHeight: 360,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <div aria-hidden style={{
      position: 'absolute', inset: '12%', borderRadius: 24,
      background: `radial-gradient(ellipse, ${tokens.primary}14 0%, transparent 70%)`,
      filter: 'blur(24px)',
    }} />
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.9, ease, delay: 0.2 }}
      style={{
        width: '100%', maxWidth: 460, height: 320,
        background: '#fff', borderRadius: 14,
        border: `1px solid ${tokens.border}`,
        boxShadow: `0 24px 60px rgba(10,10,10,0.14), 0 0 0 1px ${tokens.primary}14`,
        display: 'flex', overflow: 'hidden', position: 'relative',
      }}
    >
      {/* Sidebar */}
      <div style={{
        width: 56, background: tokens.tintNeutral,
        borderRight: `1px solid ${tokens.border}`,
        padding: '14px 0', display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: 7,
          background: tokens.primary,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{
            width: 10, height: 10, borderRadius: 2, background: '#fff',
          }} />
        </div>
        {[
          tokens.primary,
          tokens.muted,
          tokens.muted,
          tokens.muted,
        ].map((c, i) => (
          <div key={i} style={{
            width: 22, height: 22, borderRadius: 5,
            background: i === 0 ? tokens.tintTeal : 'transparent',
            border: i === 0 ? `1px solid ${tokens.primary}33` : 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 12, height: 2, background: c, borderRadius: 1, opacity: 0.7,
            }} />
          </div>
        ))}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Top: title + search */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ height: 9, width: 90, background: tokens.ink, borderRadius: 2 }} />
            <div style={{ height: 4, width: 60, background: tokens.muted, borderRadius: 2, opacity: 0.5 }} />
          </div>
          <div style={{
            height: 20, width: 70, background: tokens.tintNeutral,
            borderRadius: 4, border: `1px solid ${tokens.border}`,
          }} />
        </div>

        {/* KPI tiles */}
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { label: 'revenue', val: '124K', color: tokens.primary, bg: tokens.tintTeal },
            { label: 'users', val: '8.2K', color: tokens.accent, bg: tokens.tintAmber },
            { label: 'conv.', val: '3.4%', color: tokens.dark, bg: tokens.tintNeutral },
          ].map((tile, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: 0.5 + i * 0.08 }}
              style={{
                flex: 1, padding: 8, background: tile.bg, borderRadius: 6,
                border: `1px solid ${tile.color}26`,
                display: 'flex', flexDirection: 'column', gap: 4,
              }}
            >
              <div style={{
                fontFamily: fonts.mono, fontSize: 8, color: tile.color,
                letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>
                {tile.label}
              </div>
              <div style={{
                fontFamily: fonts.display, fontSize: 16, fontWeight: 600,
                color: tokens.ink,
              }}>
                {tile.val}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chart area */}
        <div style={{
          flex: 1, padding: 10, background: tokens.tintNeutral,
          borderRadius: 6, display: 'flex', alignItems: 'flex-end', gap: 4,
        }}>
          {[35, 55, 42, 68, 50, 78, 62, 85, 70, 92, 80, 98].map((h, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: 0.7 + i * 0.04 }}
              style={{
                flex: 1, height: `${h}%`,
                background: i % 2 === 0 ? tokens.primary : tokens.accent,
                opacity: 0.85, borderRadius: 2, transformOrigin: 'bottom',
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  </div>
);

// UI/UX design — design-system board with type, colors, components
const DesignSystemVisual = () => (
  <div style={{
    position: 'relative', width: '100%', minHeight: 360,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <div aria-hidden style={{
      position: 'absolute', inset: '12%', borderRadius: 24,
      background: `radial-gradient(ellipse, ${tokens.accent}1F 0%, transparent 70%)`,
      filter: 'blur(24px)',
    }} />
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, ease, delay: 0.2 }}
      style={{
        width: '100%', maxWidth: 440,
        background: '#fff', borderRadius: 14,
        border: `1px solid ${tokens.border}`,
        boxShadow: `0 24px 60px rgba(10,10,10,0.10)`,
        padding: 24, display: 'flex', flexDirection: 'column', gap: 20,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{
          fontFamily: fonts.mono, fontSize: 10, color: tokens.muted,
          letterSpacing: '0.14em', textTransform: 'uppercase',
        }}>
          Design system
        </div>
        <div style={{
          padding: '3px 8px', background: tokens.tintAmber,
          border: `1px solid ${tokens.accent}33`, borderRadius: 999,
          fontFamily: fonts.mono, fontSize: 9, color: tokens.accentDark,
          letterSpacing: '0.05em',
        }}>
          v1.0
        </div>
      </div>

      {/* Typography sample */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
        <div style={{
          fontFamily: fonts.display, fontSize: 64, fontWeight: 600,
          color: tokens.ink, letterSpacing: '-0.04em', lineHeight: 1,
        }}>
          Aa
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{
            fontFamily: fonts.display, fontSize: 14, fontWeight: 600,
            color: tokens.ink, letterSpacing: '-0.01em',
          }}>
            Geist · Tajawal
          </div>
          <div style={{
            fontFamily: fonts.mono, fontSize: 10, color: tokens.muted,
          }}>
            Display / Body / Arabic
          </div>
        </div>
      </div>

      {/* Color tokens */}
      <div>
        <div style={{
          fontFamily: fonts.mono, fontSize: 9, color: tokens.muted,
          letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 8,
        }}>
          Tokens
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {[
            { color: tokens.primary, name: 'primary' },
            { color: tokens.accent, name: 'accent' },
            { color: tokens.dark, name: 'dark' },
            { color: '#560736', name: 'plum' },
            { color: tokens.tintNeutral, name: 'neutral', border: true },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: -12 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: 0.4 + i * 0.06 }}
              style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}
            >
              <div style={{
                aspectRatio: '1', background: s.color, borderRadius: 6,
                border: s.border ? `1px solid ${tokens.border}` : 'none',
              }} />
              <div style={{
                fontFamily: fonts.mono, fontSize: 8, color: tokens.muted,
                textAlign: 'center',
              }}>
                {s.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Buttons row */}
      <div>
        <div style={{
          fontFamily: fonts.mono, fontSize: 9, color: tokens.muted,
          letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 8,
        }}>
          Components
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <div style={{
            padding: '6px 12px', background: tokens.primary,
            color: '#fff', fontFamily: fonts.body, fontSize: 11, fontWeight: 500,
            borderRadius: 6, boxShadow: `0 4px 12px ${tokens.primary}33`,
          }}>
            Primary
          </div>
          <div style={{
            padding: '6px 12px', background: '#fff',
            color: tokens.ink, fontFamily: fonts.body, fontSize: 11, fontWeight: 500,
            borderRadius: 6, border: `1px solid ${tokens.border}`,
          }}>
            Secondary
          </div>
          <div style={{
            padding: '6px 10px', background: 'transparent',
            color: tokens.accent, fontFamily: fonts.body, fontSize: 11, fontWeight: 500,
          }}>
            Ghost →
          </div>
        </div>
      </div>
    </motion.div>
  </div>
);

// Service row — alternating split layout
const ServiceRow = ({ label, title, copy, deliverables, visual, visualSide = 'right', accent }) => {
  const isVisualLeft = visualSide === 'left';
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease }}
      style={{
        display: 'grid',
        gridTemplateColumns: isVisualLeft ? '1fr 1.1fr' : '1.1fr 1fr',
        gap: 64, alignItems: 'center',
      }}
      className="service-row"
    >
      {isVisualLeft && <div className="service-visual">{visual}</div>}
      <div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          fontFamily: fonts.mono, fontSize: 11, color: accent,
          letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 14,
          fontWeight: 500,
        }}>
          <span style={{
            width: 6, height: 6, background: accent, borderRadius: '50%',
          }} />
          {label}
        </div>
        <h3 style={{
          fontFamily: fonts.display, fontWeight: 600,
          fontSize: 'clamp(28px, 3.4vw, 38px)', lineHeight: 1.1,
          color: tokens.ink, marginBottom: 16, letterSpacing: '-0.025em',
          maxWidth: 480,
        }}>
          {title}
        </h3>
        <p style={{
          fontFamily: fonts.body, fontSize: 16, lineHeight: 1.55,
          color: tokens.inkSoft, marginBottom: 24, maxWidth: 480,
        }}>
          {copy}
        </p>
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-30px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } },
          }}
          style={{
            listStyle: 'none', padding: 0, margin: 0,
            display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '8px 24px', maxWidth: 480,
          }}
        >
          {deliverables.map((d) => (
            <motion.li
              key={d}
              variants={itemUpSmall}
              style={{
                fontFamily: fonts.body, fontSize: 14, lineHeight: 1.5,
                color: tokens.inkSoft, paddingLeft: 18, position: 'relative',
              }}
            >
              <span style={{
                position: 'absolute', left: 0, top: 9,
                width: 6, height: 6, background: accent, borderRadius: '50%',
              }} />
              {d}
            </motion.li>
          ))}
        </motion.ul>
      </div>
      {!isVisualLeft && <div className="service-visual">{visual}</div>}
    </motion.div>
  );
};

// Wrapper for satellite tiles — handles entry animation, continuous drift, and tilt
const Satellite = ({ children, top, left, delay = 0, drift = 5, dur = 7, rotate = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.6 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, ease, delay }}
    style={{
      position: 'absolute', top, left,
      transform: 'translate(-50%, -50%)',
    }}
  >
    <motion.div
      animate={{
        y: [0, -drift, 0, drift, 0],
        rotate: [rotate, rotate + 1.5, rotate, rotate - 1.5, rotate],
      }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  </motion.div>
);

// Decorative floating brand-mark glyph for backgrounds
const FloatGlyph = ({ glyph, size = 80, color, x, y, duration = 12 }) => (
  <motion.div
    aria-hidden
    animate={{
      y: [0, -16, 0],
      rotate: [0, 4, 0],
    }}
    transition={{ duration, ease: 'easeInOut', repeat: Infinity }}
    style={{
      position: 'absolute', left: x, top: y, color,
      fontFamily: fonts.mono, fontSize: size, fontWeight: 500,
      opacity: 0.08, pointerEvents: 'none', userSelect: 'none', lineHeight: 1,
    }}
  >
    {glyph}
  </motion.div>
);

// ─── Animation helpers ────────────────────────────────────────────────

const groupStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const itemUpSmall = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

// Single word with optional amber highlight underline that draws on
const HeroWord = ({ children, delay, underline = false, underlineDelay = 1.2 }) => (
  <span style={{
    display: 'inline-block', verticalAlign: 'top', position: 'relative',
  }}>
    <span style={{ display: 'inline-block', overflow: 'hidden', position: 'relative', zIndex: 1 }}>
      <motion.span
        initial={{ y: '110%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease, delay }}
        style={{ display: 'inline-block' }}
      >
        {children}
      </motion.span>
    </span>
    {underline && (
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease, delay: underlineDelay }}
        style={{
          position: 'absolute',
          left: 0, right: '0.15em', bottom: '0.06em',
          height: '0.32em',
          background: tokens.accent,
          opacity: 0.4,
          transformOrigin: 'left center',
          borderRadius: 2,
          zIndex: 0,
        }}
      />
    )}
  </span>
);

// Word-stagger reveal for section titles, with optional last-word amber highlight
const SplitTitle = ({ text, highlightLast = false }) => {
  const words = text.split(' ');
  return (
    <motion.span
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.07, delayChildren: 0 } },
      }}
      style={{ display: 'inline-block' }}
    >
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        const showUnderline = highlightLast && isLast;
        return (
          <span
            key={i}
            style={{
              display: 'inline-block', verticalAlign: 'top', position: 'relative',
              marginRight: isLast ? 0 : '0.28em',
            }}
          >
            <span style={{ display: 'inline-block', overflow: 'hidden', position: 'relative', zIndex: 1 }}>
              <motion.span
                variants={{
                  hidden: { y: '110%', opacity: 0 },
                  show: { y: 0, opacity: 1, transition: { duration: 0.75, ease } },
                }}
                style={{ display: 'inline-block' }}
              >
                {word}
              </motion.span>
            </span>
            {showUnderline && (
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.8, ease,
                  delay: words.length * 0.07 + 0.25,
                }}
                style={{
                  position: 'absolute',
                  left: 0, right: 0, bottom: '0.05em',
                  height: '0.3em',
                  background: tokens.accent,
                  opacity: 0.4,
                  transformOrigin: 'left center',
                  borderRadius: 2,
                  zIndex: 0,
                }}
              />
            )}
          </span>
        );
      })}
    </motion.span>
  );
};

// CTA button — primary uses brand teal, with arrow micro-interaction
const ArrowButton = ({ children, primary = false, arrow = true, href }) => {
  const Tag = href ? motion.a : motion.button;
  return (
    <Tag
      {...(href ? { href } : {})}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      animate="rest"
      style={{
        fontFamily: fonts.body, fontWeight: 500, fontSize: 15,
        padding: '12px 22px', borderRadius: 10, cursor: 'pointer',
        background: primary ? tokens.primary : '#fff',
        color: primary ? '#fff' : tokens.ink,
        border: primary ? 'none' : `1px solid ${tokens.border}`,
        display: 'inline-flex', alignItems: 'center', gap: 6,
        boxShadow: primary ? `0 4px 14px ${tokens.primary}33` : 'none',
        textDecoration: 'none',
      }}
    >
      <span>{children}</span>
      {arrow && (
        <motion.span
          variants={{ rest: { x: 0 }, hover: { x: 5 } }}
          transition={{ duration: 0.25, ease }}
          style={{ display: 'inline-block' }}
        >
          →
        </motion.span>
      )}
    </Tag>
  );
};

// WhatsApp link button — official green, with icon, opens chat
const WhatsAppButton = ({ phone = '97450002048', children = 'WhatsApp us' }) => (
  <motion.a
    href={`https://wa.me/${phone}`}
    target="_blank"
    rel="noopener noreferrer"
    initial="rest"
    whileHover="hover"
    whileTap={{ scale: 0.97 }}
    animate="rest"
    style={{
      fontFamily: fonts.body, fontWeight: 500, fontSize: 15,
      padding: '12px 20px', borderRadius: 10, cursor: 'pointer',
      background: '#25D366', color: '#fff', textDecoration: 'none',
      display: 'inline-flex', alignItems: 'center', gap: 8,
      boxShadow: '0 4px 14px rgba(37, 211, 102, 0.35)',
      transition: 'background 0.2s ease',
    }}
    onMouseOver={(e) => { e.currentTarget.style.background = '#1FB855'; }}
    onMouseOut={(e) => { e.currentTarget.style.background = '#25D366'; }}
  >
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.057 21.785h-.005a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.889-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
    {children}
  </motion.a>
);

// Live status dot with pulsing ring
const PulseDot = ({ color }) => (
  <span style={{ position: 'relative', width: 8, height: 8, display: 'inline-block' }}>
    <motion.span
      animate={{ scale: [1, 2.4, 1], opacity: [0.6, 0, 0.6] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
      style={{
        position: 'absolute', inset: 0, borderRadius: '50%', background: color,
      }}
    />
    <span style={{
      position: 'absolute', inset: 1, borderRadius: '50%', background: color,
    }} />
  </span>
);

// Section wrapper
const Section = ({ label, title, highlightLast = false, children, bg = tokens.bg, id, decor }) => (
  <section id={id} style={{ background: bg, padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
    {decor}
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', position: 'relative' }}>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        variants={groupStagger}
      >
        <motion.div variants={itemUpSmall} style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          fontFamily: fonts.mono, fontSize: 12, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: tokens.primary, marginBottom: 16,
        }}>
          <span style={{
            width: 6, height: 6, background: tokens.primary, borderRadius: '50%',
          }} />
          {label}
        </motion.div>
        <h2 style={{
          fontFamily: fonts.display, fontWeight: 600,
          fontSize: 'clamp(32px, 4.4vw, 48px)', lineHeight: 1.05,
          color: tokens.ink, marginBottom: 56, letterSpacing: '-0.03em',
          maxWidth: 760,
        }}>
          <SplitTitle text={title} highlightLast={highlightLast} />
        </h2>
        <motion.div variants={itemUp}>{children}</motion.div>
      </motion.div>
    </div>
  </section>
);

const Chip = ({ children }) => (
  <motion.span
    variants={itemUpSmall}
    style={{
      fontFamily: fonts.mono, fontSize: 11, padding: '4px 10px',
      borderRadius: 999, border: `1px solid ${tokens.border}`,
      color: tokens.inkSoft, background: '#fff',
    }}
  >
    {children}
  </motion.span>
);

// ─── Site Header ─────────────────────────────────────────────────────

const GlobeIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2c2.5 3 4 6.5 4 10s-1.5 7-4 10c-2.5-3-4-6.5-4-10s1.5-7 4-10z" />
  </svg>
);

const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState('EN');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/portfolio' },
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease, delay: 0.1 }}
      style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: scrolled ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.5)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: scrolled ? `1px solid ${tokens.border}` : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,0.02)' : 'none',
        transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '14px 32px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 32,
      }}>
        {/* Brand */}
        <a href="#top" style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          textDecoration: 'none', color: tokens.ink, flexShrink: 0,
        }}>
          <ShafrahMark size={32} mountAnimate />
          <span style={{
            display: 'inline-flex', alignItems: 'baseline', gap: 7,
            whiteSpace: 'nowrap', color: tokens.primary,
          }}>
            <span style={{
              fontFamily: fonts.display, fontWeight: 700, fontSize: 18,
              letterSpacing: '0.05em', lineHeight: 1,
            }}>
              SHAFRAH
            </span>
            <span style={{ color: `${tokens.primary}66`, fontWeight: 400, lineHeight: 1 }}>·</span>
            <span style={{
              fontFamily: fonts.arabic, fontWeight: 700, fontSize: 18,
              lineHeight: 1,
            }}>
              شفرة
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="site-nav" style={{ display: 'flex', gap: 2 }}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              style={{
                padding: '8px 14px', fontFamily: fonts.body, fontSize: 14, fontWeight: 500,
                color: tokens.inkSoft, textDecoration: 'none', borderRadius: 8,
                transition: 'background 0.2s ease, color 0.2s ease',
                position: 'relative',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.color = tokens.ink;
                e.currentTarget.style.background = `${tokens.primary}0F`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.color = tokens.inkSoft;
                e.currentTarget.style.background = 'transparent';
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            onClick={() => setLang(lang === 'EN' ? 'AR' : 'EN')}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 12px', fontFamily: fonts.mono, fontSize: 12, fontWeight: 500,
              color: tokens.inkSoft, background: '#fff',
              border: `1px solid ${tokens.border}`, borderRadius: 8, cursor: 'pointer',
              letterSpacing: '0.04em', transition: 'all 0.2s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.color = tokens.primary;
              e.currentTarget.style.borderColor = tokens.primary;
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.color = tokens.inkSoft;
              e.currentTarget.style.borderColor = tokens.border;
            }}
          >
            <GlobeIcon size={13} />
            {lang === 'EN' ? 'العربية' : 'English'}
          </button>
          <div className="site-cta">
            <ArrowButton primary href="/contact">Start a project</ArrowButton>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-toggle"
            aria-label="Menu"
            style={{
              display: 'none', padding: 8, background: '#fff',
              border: `1px solid ${tokens.border}`, borderRadius: 8, cursor: 'pointer',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={tokens.ink} strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .site-nav { display: none !important; }
          .site-cta { display: none !important; }
          .mobile-menu-toggle { display: flex !important; }
        }
      `}</style>
    </motion.header>
  );
};

// ─── Site Footer ─────────────────────────────────────────────────────

const FooterCol = ({ title, links }) => (
  <div>
    <div style={{
      fontFamily: fonts.mono, fontSize: 11, color: tokens.muted,
      letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 18, fontWeight: 500,
    }}>
      {title}
    </div>
    <ul style={{
      listStyle: 'none', padding: 0, margin: 0,
      display: 'flex', flexDirection: 'column', gap: 12,
    }}>
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href || '#'}
            style={{
              fontFamily: fonts.body, fontSize: 14, color: tokens.inkSoft,
              textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6,
              transition: 'color 0.2s ease',
            }}
            onMouseOver={(e) => { e.currentTarget.style.color = tokens.primary; }}
            onMouseOut={(e) => { e.currentTarget.style.color = tokens.inkSoft; }}
          >
            {link.label}
            {link.external && (
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            )}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const SiteFooter = () => (
  <footer style={{
    background: tokens.tintNeutral, padding: '88px 32px 32px',
    borderTop: `1px solid ${tokens.border}`,
    position: 'relative', overflow: 'hidden',
  }}>
    <FloatGlyph glyph="{" size={220} color={tokens.primary} x="-3%" y="20%" duration={14} />
    <FloatGlyph glyph="}" size={220} color={tokens.primary} x="93%" y="56%" duration={16} />

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, ease }}
      style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}
    >
      <div className="footer-grid" style={{
        display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', gap: 64,
        marginBottom: 56, paddingBottom: 48,
        borderBottom: `1px solid ${tokens.border}`,
      }}>
        {/* Brand col */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <ShafrahMark size={48} mountAnimate={false} />
            <div>
              <div style={{
                fontFamily: fonts.display, fontWeight: 700, fontSize: 22,
                color: tokens.primary, letterSpacing: '0.04em', lineHeight: 1.1,
              }}>
                SHAFRAH
              </div>
              <div style={{
                fontFamily: fonts.arabic, fontWeight: 700, fontSize: 18,
                color: tokens.primary, lineHeight: 1.1, marginTop: 2,
              }}>
                شفرة
              </div>
            </div>
          </div>
          <p style={{
            fontFamily: fonts.body, fontSize: 14, lineHeight: 1.6,
            color: tokens.inkSoft, marginBottom: 22, maxWidth: 340,
          }}>
            We design and build custom websites, mobile apps, and software for
            businesses in Qatar and beyond. Bilingual EN/AR, end to end.
          </p>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 12px', background: '#fff',
            border: `1px solid ${tokens.border}`, borderRadius: 999,
            fontFamily: fonts.mono, fontSize: 11, color: tokens.inkSoft,
            letterSpacing: '0.05em', marginBottom: 24,
          }}>
            <PulseDot color="#22C55E" />
            Available for new projects
          </div>
          <div style={{
            display: 'flex', flexDirection: 'column', gap: 6,
            fontFamily: fonts.body, fontSize: 13, color: tokens.muted,
          }}>
            <div>West Bay, Doha · Qatar</div>
            <a href="mailto:hello@shafrah.qa" style={{
              color: tokens.inkSoft, textDecoration: 'none',
            }}>hello@shafrah.qa</a>
            <a href="tel:+97450002048" style={{
              color: tokens.inkSoft, textDecoration: 'none',
              fontFamily: fonts.mono, letterSpacing: '0.02em',
            }}>+974 5000 2048</a>
          </div>
        </div>

        <FooterCol
          title="Services"
          links={[
            { label: 'Web development', href: '/services#web' },
            { label: 'Mobile apps', href: '/services#mobile' },
            { label: 'Custom software', href: '/services#software' },
            { label: 'UI / UX design', href: '/services#design' },
            { label: 'All services', href: '/services' },
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Work', href: '/portfolio' },
            { label: 'Blog', href: '/blog' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
        <FooterCol
          title="Connect"
          links={[
            { label: 'WhatsApp', external: true, href: 'https://wa.me/97450002048' },
            { label: 'LinkedIn', external: true },
            { label: 'Instagram', external: true },
            { label: 'GitHub', external: true },
            { label: 'X (Twitter)', external: true },
          ]}
        />
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom" style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 16,
      }}>
        <div style={{
          fontFamily: fonts.mono, fontSize: 12, color: tokens.muted,
          letterSpacing: '0.04em',
        }}>
          © 2026 Shafrah. All rights reserved.
        </div>
        <div style={{
          display: 'flex', gap: 24, fontFamily: fonts.mono, fontSize: 12,
          color: tokens.muted, letterSpacing: '0.04em',
        }}>
          {[
            { label: 'Terms', href: '/terms' },
            { label: 'Refund Policy', href: '/refund-policy' },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s ease' }}
              onMouseOver={(e) => { e.currentTarget.style.color = tokens.ink; }}
              onMouseOut={(e) => { e.currentTarget.style.color = tokens.muted; }}
            >
              {l.label}
            </a>
          ))}
        </div>
        <div style={{
          fontFamily: fonts.mono, fontSize: 12, color: tokens.muted,
          letterSpacing: '0.04em',
        }}>
          <span style={{ color: tokens.primary, fontWeight: 500 }}>Built</span> in Qatar.
        </div>
      </div>
    </motion.div>

    <style>{`
      @media (max-width: 900px) {
        .footer-grid {
          grid-template-columns: 1fr 1fr !important;
          gap: 40px !important;
        }
        .footer-bottom {
          justify-content: flex-start !important;
          flex-direction: column !important;
          align-items: flex-start !important;
        }
      }
      @media (max-width: 560px) {
        .footer-grid {
          grid-template-columns: 1fr !important;
        }
      }
    `}</style>
  </footer>
);

const StyleTile = () => {
  useEffect(() => {
    if (document.getElementById('style-tile-fonts')) return;
    const link = document.createElement('link');
    link.id = 'style-tile-fonts';
    link.rel = 'stylesheet';
    link.href = FONTS_HREF;
    document.head.appendChild(link);
  }, []);

  const trustLogos = [
    { src: '/clients/arkaan-logo.png', alt: 'Arkaan Bookstore', h: 32 },
    { src: '/clients/baking-logo.png', alt: 'Baking Doha', h: 36 },
    { src: '/portfolio/beauty-porter/logo.svg', alt: 'Beauty Porter', h: 44 },
    { src: '/portfolio/wasel/logo.png', alt: 'Wasel', h: 38 },
  ];

  return (
    <div style={{
      background: tokens.bg, color: tokens.ink, minHeight: '100vh',
      fontFamily: fonts.body,
    }}>
      <SiteHeader />

      {/* HERO */}
      <header style={{
        background: tokens.bg, padding: '88px 32px 88px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative floating glyphs */}
        <FloatGlyph glyph="{" size={180} color={tokens.primary} x="2%" y="14%" duration={11} />
        <FloatGlyph glyph="}" size={180} color={tokens.primary} x="92%" y="72%" duration={13} />

        <div style={{
          maxWidth: 1200, margin: '0 auto', position: 'relative',
          display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 48,
          alignItems: 'center',
        }} className="hero-grid">
          {/* Left column — text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                fontFamily: fonts.mono, fontSize: 12, letterSpacing: '0.18em',
                textTransform: 'uppercase', color: tokens.muted, marginBottom: 28,
                padding: '6px 14px', border: `1px solid ${tokens.border}`,
                borderRadius: 999, background: '#fff',
              }}
            >
              <PulseDot color={tokens.primary} />
              Software studio · Doha, Qatar
            </motion.div>

            <h1 style={{
              fontFamily: fonts.display, fontWeight: 600,
              fontSize: 'clamp(40px, 5.6vw, 72px)', lineHeight: 1.02,
              letterSpacing: '-0.04em', color: tokens.ink, marginBottom: 24,
            }}>
              <HeroWord delay={0.15}>Software</HeroWord>{' '}
              <HeroWord delay={0.21}>that</HeroWord>{' '}
              <HeroWord delay={0.27} underline underlineDelay={1.4}>ships,</HeroWord>
              <br />
              <HeroWord delay={0.45}>built</HeroWord>{' '}
              <HeroWord delay={0.51}>in</HeroWord>{' '}
              <HeroWord delay={0.57}>Qatar.</HeroWord>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.9 }}
              style={{
                fontFamily: fonts.body, fontSize: 18, lineHeight: 1.55,
                color: tokens.inkSoft, maxWidth: 540, marginBottom: 36,
              }}
            >
              We design and build custom websites, mobile apps, and software for
              businesses that need real engineering, not templates. Bilingual EN/AR,
              end to end.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 1.05 }}
              style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
            >
              <ArrowButton primary href="/contact">Start a project</ArrowButton>
              <ArrowButton arrow={false} href="/portfolio">See our work</ArrowButton>
            </motion.div>
          </div>

          {/* Right column — animated visual */}
          <div className="hero-visual">
            <HeroVisual />
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .hero-grid {
              grid-template-columns: 1fr !important;
              gap: 56px !important;
              text-align: center;
            }
            .hero-grid > div:first-child > div:first-child,
            .hero-grid h1,
            .hero-grid p,
            .hero-grid > div:first-child > div:last-child {
              margin-left: auto !important;
              margin-right: auto !important;
            }
            .hero-grid > div:first-child > div:last-child {
              justify-content: center !important;
            }
          }
        `}</style>
      </header>

      {/* TRUSTED BY — infinite marquee */}
      <section style={{
        background: tokens.bg, padding: '32px 0 80px',
        borderTop: `1px solid ${tokens.border}`,
        borderBottom: `1px solid ${tokens.border}`,
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <div style={{
            fontFamily: fonts.mono, fontSize: 11, letterSpacing: '0.18em',
            textTransform: 'uppercase', color: tokens.muted,
            textAlign: 'center', marginBottom: 32,
          }}>
            Trusted by teams in Qatar
          </div>
          <div style={{
            position: 'relative', overflow: 'hidden',
            maskImage: 'linear-gradient(to right, transparent, black 80px, black calc(100% - 80px), transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 80px, black calc(100% - 80px), transparent)',
          }}>
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
              style={{
                display: 'flex', alignItems: 'center', gap: 96, width: 'max-content',
              }}
            >
              {[...trustLogos, ...trustLogos, ...trustLogos].map((logo, i) => (
                <img
                  key={`${logo.src}-${i}`}
                  src={logo.src}
                  alt={logo.alt}
                  style={{
                    maxHeight: logo.h, maxWidth: 160, objectFit: 'contain',
                    filter: 'grayscale(100%)', opacity: 0.5, flexShrink: 0,
                    transition: 'opacity 0.3s ease, filter 0.3s ease',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.filter = 'grayscale(0%)';
                    e.currentTarget.style.opacity = '1';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.filter = 'grayscale(100%)';
                    e.currentTarget.style.opacity = '0.5';
                  }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SERVICES — pale teal */}
      <Section
        label="Services"
        title="What we build"
        highlightLast
        bg={tokens.tintTeal}
        decor={
          <>
            <FloatGlyph glyph="{" size={140} color={tokens.primary} x="-2%" y="14%" duration={14} />
            <FloatGlyph glyph="}" size={140} color={tokens.primary} x="92%" y="76%" duration={12} />
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 96 }}>
          <ServiceRow
            label="Web Development"
            title="Websites and web apps that load fast and convert."
            copy="Custom-coded, not template-based. Built bilingual EN/AR from the start, optimised for Google, hosted on fast global infrastructure."
            deliverables={[
              'Marketing & landing pages',
              'Online stores (e-commerce)',
              'Booking & enquiry flows',
              'Customer dashboards',
              'Bilingual EN/AR by default',
              'SEO + Google-ready',
            ]}
            visual={<WebStackVisual />}
            visualSide="right"
            accent={tokens.primary}
          />
          <ServiceRow
            label="Mobile apps"
            title="Apps people actually keep on their phone."
            copy="Native-feeling iPhone, Android and tablet apps. We design, build and ship to the App Store and Play Store — including developer-account setup and submission."
            deliverables={[
              'Native iOS (Swift)',
              'Native Android (Kotlin)',
              'Cross-platform (Flutter, React Native)',
              'Push notifications',
              'In-app payments',
              'App Store + Play Store launch',
            ]}
            visual={<DualPhonesVisual />}
            visualSide="left"
            accent={tokens.accent}
          />
          <ServiceRow
            label="Custom software"
            title="Internal tools your team will actually use."
            copy="Dashboards, admin panels, ERPs, CRMs, automations — built for the way you work today and the way you want to work next year."
            deliverables={[
              'Admin dashboards',
              'Custom CRMs / ERPs',
              'API + integrations',
              'Workflow automations',
              'Data + reporting',
              'Cloud-hosted, secure',
            ]}
            visual={<DashboardVisual />}
            visualSide="right"
            accent={tokens.primary}
          />
          <ServiceRow
            label="UI / UX design"
            title="Design systems that scale with your product."
            copy="Product UX, brand identity, and reusable design systems. Figma to code, with real engineering handoff — not just pretty mockups."
            deliverables={[
              'Product UX research',
              'Wireframes + prototypes',
              'Visual design + brand',
              'Design tokens / systems',
              'Figma → code handoff',
              'Bilingual EN/AR design',
            ]}
            visual={<DesignSystemVisual />}
            visualSide="left"
            accent={tokens.accent}
          />
        </div>
      </Section>

      {/* CASE STUDIES — white */}
      <Section label="Selected work" title="Recent projects" highlightLast bg={tokens.bg}>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={groupStagger}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24,
          }}
        >
          {[
            {
              client: 'Arkaan Bookstore',
              clientAr: 'مكتبة أركان',
              sector: 'Retail · Bookstore · E-commerce',
              url: 'arkaan.qa',
              status: { label: 'live', color: '#560736', live: true },
              frame: 'browser',
              logo: '/clients/arkaan-logo.png',
              logoMaxH: 56,
              tint: '#FBF1F4',
              accent: '#560736',
              copy: 'A bilingual EN/AR storefront for one of Doha\'s established booksellers — Arabic, Islamic, English and children\'s books, plus stationery and a printing service.',
              built: [
                'Bilingual EN/AR storefront with native RTL layout',
                'Product catalog with carousels and category navigation',
                'Cash-on-delivery flow tuned for Qatar',
                'Printing-services request form',
                'SEO + Open Graph optimisation',
              ],
              chips: ['React', 'Vite', 'framer-motion', 'Swiper', 'i18n'],
            },
            {
              client: 'Baking · Doha',
              clientAr: 'بيكينغ · الدوحة',
              sector: 'F&B · Bakery · Brand',
              url: 'baking.qa',
              status: { label: 'live', color: '#7B5A2E', live: true },
              frame: 'browser',
              logo: '/clients/baking-logo.png',
              logoMaxH: 60,
              tint: '#FAF5EC',
              accent: '#7B5A2E',
              copy: 'Editorial brand site for a Doha bakery — premium typography, refined product imagery, and a live map-based store and delivery-zone locator.',
              built: [
                'Editorial brand site with custom typography system',
                'Interactive store + delivery-zone locator on maps',
                'Animated scroll-driven sections',
                'Responsive product showcase grid',
                'Mobile-first performance — sub-second load',
              ],
              chips: ['React', 'Vite', 'Leaflet', 'Fraunces', 'framer-motion'],
            },
            {
              client: 'Beauty Porter',
              clientAr: 'بيوتي بورتر',
              sector: 'Mobile · Beauty · Booking',
              url: null,
              status: { label: 'in development', color: '#3D3D3D', live: false },
              frame: 'phone',
              logo: '/portfolio/beauty-porter/logo.svg',
              logoMaxH: 56,
              tint: '#FBF4F0',
              accent: '#3D3D3D',
              copy: 'A beauty services booking platform connecting customers with salons and beauty professionals across Qatar — real-time availability, online booking, and service management.',
              built: [
                'Native iOS and Android apps',
                'Real-time salon availability & scheduling',
                'Service provider profiles with ratings & reviews',
                'Secure online payments',
                'Push notifications for booking reminders',
                'Bilingual EN/AR interface',
              ],
              chips: ['React Native', 'Node.js', 'MongoDB', 'iOS', 'Android'],
            },
            {
              client: 'Wasel',
              clientAr: 'واصل',
              sector: 'Mobile · Mobility · Delivery',
              url: null,
              status: { label: 'in development', color: '#1a1a2e', live: false },
              frame: 'phone',
              logo: '/portfolio/wasel/logo.png',
              logoMaxH: 56,
              tint: '#F1F3F8',
              accent: '#1a1a2e',
              copy: 'A ride-hailing and delivery application built for Qatar — multiple ride categories, real-time GPS tracking, and a fully bilingual interface for both rider and driver.',
              built: [
                'Multiple ride categories (Economy, Premium, XL)',
                'Real-time GPS tracking for rides',
                'Rider and driver companion apps',
                'Ride history and trip details',
                'Bilingual interface with dark mode',
                'Native iOS and Android builds',
              ],
              chips: ['React Native', 'Expo', 'Node.js', 'PostgreSQL', 'Prisma'],
            },
          ].map((cs) => (
            <motion.article
              key={cs.client}
              variants={itemUp}
              initial="rest"
              whileHover="hover"
              animate="rest"
              style={{
                background: '#fff', border: `1px solid ${tokens.border}`,
                borderRadius: 14, overflow: 'hidden',
                display: 'flex', flexDirection: 'column', cursor: 'default',
              }}
            >
              <motion.div
                variants={{
                  rest: { y: 0, boxShadow: '0 0 0 rgba(0,0,0,0)' },
                  hover: { y: -6, boxShadow: `0 18px 50px ${tokens.primary}1F` },
                }}
                transition={{ duration: 0.35, ease }}
                style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{
                  aspectRatio: '16/9', position: 'relative',
                  borderBottom: `1px solid ${tokens.border}`, overflow: 'hidden',
                }}>
                  {cs.frame === 'browser' ? (
                    <BrowserFrame url={cs.url} tint={cs.tint}>
                      <motion.img
                        variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
                        transition={{ duration: 0.5, ease }}
                        src={cs.logo}
                        alt={`${cs.client} logo`}
                        style={{ maxHeight: cs.logoMaxH, maxWidth: '60%', objectFit: 'contain' }}
                      />
                    </BrowserFrame>
                  ) : cs.frame === 'phone' ? (
                    <PhoneFrame tint={cs.tint} accent={cs.accent}>
                      {/* Logo at top of phone screen */}
                      <div style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        height: 32, marginBottom: 4,
                      }}>
                        <img
                          src={cs.logo}
                          alt={`${cs.client} logo`}
                          style={{ maxHeight: 28, maxWidth: '80%', objectFit: 'contain' }}
                        />
                      </div>
                      {/* Abstract content blocks */}
                      <div style={{
                        height: 36, borderRadius: 6,
                        background: '#fff', border: `1px solid ${cs.accent}1F`,
                        display: 'flex', alignItems: 'center', padding: 6, gap: 6,
                      }}>
                        <div style={{
                          width: 22, height: 22, borderRadius: '50%',
                          background: cs.accent, opacity: 0.8,
                        }} />
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                          <div style={{ height: 4, width: '70%', background: tokens.border, borderRadius: 2 }} />
                          <div style={{ height: 3, width: '50%', background: tokens.border, borderRadius: 2 }} />
                        </div>
                      </div>
                      <div style={{
                        height: 36, borderRadius: 6,
                        background: '#fff', border: `1px solid ${cs.accent}1F`,
                        display: 'flex', alignItems: 'center', padding: 6, gap: 6,
                      }}>
                        <div style={{
                          width: 22, height: 22, borderRadius: '50%',
                          background: tokens.primary, opacity: 0.7,
                        }} />
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                          <div style={{ height: 4, width: '60%', background: tokens.border, borderRadius: 2 }} />
                          <div style={{ height: 3, width: '40%', background: tokens.border, borderRadius: 2 }} />
                        </div>
                      </div>
                      {/* CTA button mock */}
                      <div style={{
                        marginTop: 'auto', height: 24, borderRadius: 4,
                        background: cs.accent,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <div style={{ height: 3, width: 32, background: '#fff', opacity: 0.9, borderRadius: 2 }} />
                      </div>
                    </PhoneFrame>
                  ) : (
                    <div style={{
                      width: '100%', height: '100%', background: cs.tint,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <motion.img
                        variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
                        transition={{ duration: 0.5, ease }}
                        src={cs.logo}
                        alt={`${cs.client} logo`}
                        style={{ maxHeight: cs.logoMaxH, maxWidth: '70%', objectFit: 'contain' }}
                      />
                    </div>
                  )}
                  <div style={{
                    position: 'absolute', top: 12, right: 12,
                    fontFamily: fonts.mono, fontSize: 10, color: cs.status.color,
                    letterSpacing: '0.14em', textTransform: 'uppercase',
                    padding: '5px 10px', background: 'rgba(255,255,255,0.92)',
                    borderRadius: 999, border: `1px solid rgba(0,0,0,0.05)`,
                    backdropFilter: 'blur(8px)',
                    display: 'inline-flex', alignItems: 'center', gap: 7,
                    zIndex: 3,
                  }}>
                    {cs.status.live ? (
                      <PulseDot color={cs.status.color} />
                    ) : (
                      <span style={{
                        width: 6, height: 6, borderRadius: '50%', background: cs.status.color,
                      }} />
                    )}
                    {cs.status.label}
                  </div>
                </div>
                <div style={{ padding: 28, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{
                    fontFamily: fonts.mono, fontSize: 11, color: tokens.primary,
                    letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10,
                    fontWeight: 500,
                  }}>
                    {cs.sector}
                  </div>
                  <h3 style={{
                    fontFamily: fonts.display, fontWeight: 600, fontSize: 24,
                    lineHeight: 1.2, color: tokens.ink, marginBottom: 4,
                    letterSpacing: '-0.025em',
                  }}>
                    {cs.client}
                  </h3>
                  <div style={{
                    fontFamily: fonts.arabic, fontSize: 16, color: tokens.muted,
                    marginBottom: 14, direction: 'rtl', textAlign: 'left',
                  }}>
                    {cs.clientAr}
                  </div>
                  <p style={{
                    fontFamily: fonts.body, fontSize: 14, lineHeight: 1.6,
                    color: tokens.inkSoft, marginBottom: 18,
                  }}>
                    {cs.copy}
                  </p>

                  <div style={{
                    fontFamily: fonts.mono, fontSize: 10, color: tokens.muted,
                    letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 10,
                  }}>
                    What we built
                  </div>
                  <motion.ul
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-30px' }}
                    variants={{
                      hidden: {},
                      show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } },
                    }}
                    style={{
                      listStyle: 'none', padding: 0, margin: '0 0 20px',
                      display: 'flex', flexDirection: 'column', gap: 6,
                    }}
                  >
                    {cs.built.map((b) => (
                      <motion.li
                        key={b}
                        variants={itemUpSmall}
                        style={{
                          fontFamily: fonts.body, fontSize: 13, lineHeight: 1.5,
                          color: tokens.inkSoft, paddingLeft: 18, position: 'relative',
                        }}
                      >
                        <span style={{
                          position: 'absolute', left: 0, top: 8,
                          width: 6, height: 6, background: cs.accent,
                          borderRadius: '50%',
                        }} />
                        {b}
                      </motion.li>
                    ))}
                  </motion.ul>

                  <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-20px' }}
                    variants={{
                      hidden: {},
                      show: { transition: { staggerChildren: 0.03, delayChildren: 0.15 } },
                    }}
                    style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 18 }}
                  >
                    {cs.chips.map((c) => <Chip key={c}>{c}</Chip>)}
                  </motion.div>

                  {cs.url ? (
                    <motion.a
                      href={`https://${cs.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial="rest"
                      whileHover="hover"
                      animate="rest"
                      style={{
                        fontFamily: fonts.body, fontSize: 14, fontWeight: 500,
                        color: tokens.primary, textDecoration: 'none',
                        display: 'inline-flex', alignItems: 'center', gap: 6,
                        marginTop: 'auto', alignSelf: 'flex-start',
                      }}
                    >
                      <span>Visit {cs.url}</span>
                      <motion.span
                        variants={{ rest: { x: 0 }, hover: { x: 5 } }}
                        transition={{ duration: 0.25, ease }}
                        style={{ display: 'inline-block' }}
                      >
                        →
                      </motion.span>
                    </motion.a>
                  ) : (
                    <div style={{
                      fontFamily: fonts.body, fontSize: 14, fontWeight: 500,
                      color: tokens.muted, marginTop: 'auto',
                    }}>
                      Coming soon
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </Section>

      {/* CTA — pale amber */}
      <Section
        label="Get in touch"
        title="Have a project in mind?"
        highlightLast
        bg={tokens.tintAmber}
        decor={
          <>
            <FloatGlyph glyph="</>" size={120} color={tokens.accent} x="8%" y="20%" duration={11} />
            <FloatGlyph glyph="</>" size={80} color={tokens.primary} x="86%" y="62%" duration={13} />
          </>
        }
      >
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.4, ease }}
          style={{
            background: '#fff', border: `1px solid ${tokens.border}`,
            borderRadius: 14, padding: 56, textAlign: 'center',
            position: 'relative', overflow: 'hidden',
          }}
        >
          {/* Two animated radial blobs in brand colors */}
          <motion.div
            animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.15, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute', top: '-30%', right: '-10%',
              width: 280, height: 280, borderRadius: '50%',
              background: `radial-gradient(circle, ${tokens.accent}33 0%, transparent 70%)`,
              pointerEvents: 'none',
            }}
          />
          <motion.div
            animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            style={{
              position: 'absolute', bottom: '-30%', left: '-10%',
              width: 260, height: 260, borderRadius: '50%',
              background: `radial-gradient(circle, ${tokens.primary}26 0%, transparent 70%)`,
              pointerEvents: 'none',
            }}
          />

          <h3 style={{
            fontFamily: fonts.display, fontWeight: 600,
            fontSize: 'clamp(28px, 4vw, 44px)', lineHeight: 1.1,
            letterSpacing: '-0.025em', color: tokens.ink, marginBottom: 16,
            position: 'relative',
          }}>
            <SplitTitle text="Let's build something real." highlightLast />
          </h3>
          <p style={{
            fontFamily: fonts.body, fontSize: 17, lineHeight: 1.55,
            color: tokens.inkSoft, maxWidth: 540, margin: '0 auto 32px',
            position: 'relative',
          }}>
            Tell us what you're trying to ship. We'll come back within one
            business day with a scoped proposal.
          </p>
          <div style={{
            display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap',
            position: 'relative',
          }}>
            <ArrowButton primary href="/contact">Start a project</ArrowButton>
            <WhatsAppButton />
          </div>
        </motion.div>
      </Section>

      <SiteFooter />
    </div>
  );
};

export default StyleTile;
