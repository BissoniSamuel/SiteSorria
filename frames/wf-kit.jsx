// wf-kit.jsx — low-fi wireframe primitives for Instituto Sorrir.
// Ink-on-paper sketch language. The ONE meaningful color is green = the
// single WhatsApp conversion. Everything else is ink/paper/hatch.
// Exports primitives to window.

const WF = {
  ink: '#2c2b27',
  inkSoft: '#7d7a70',
  line: '#dcdacf',
  lineDark: '#c4c1b4',
  paper: '#fbfaf5',
  panel: '#f3f1e9',
  green: '#bd961d',     // GOLD accent / conversion (kept key name to limit churn)
  greenSoft: '#f6ecc8',
  navy: '#15294c',
  note: '#fcef9a',      // sticky annotation
  noteInk: '#5d5326',
};

// hand-drawn wobbly rectangle radius
const SKETCH_RADIUS = '14px 8px 16px 9px / 9px 16px 8px 14px';

if (typeof document !== 'undefined' && !document.getElementById('wf-styles')) {
  const s = document.createElement('style');
  s.id = 'wf-styles';
  s.textContent = `
  .wf-root{font-family:'Kalam',cursive;color:${WF.ink};-webkit-font-smoothing:antialiased;line-height:1.4}
  .wf-root *{box-sizing:border-box}
  .wf-hand{font-family:'Caveat',cursive}
  .wf-sketch{border:2px solid ${WF.ink};border-radius:${SKETCH_RADIUS};background:${WF.paper}}
  .wf-dash{border:2px dashed ${WF.lineDark};border-radius:${SKETCH_RADIUS}}
  /* the page being wireframed shows annotations only when root has .wf-annot */
  .wf-note{display:none}
  .wf-root.wf-annot .wf-note{display:block}
  /* accent toggle: when .wf-noaccent, green collapses to ink */
  .wf-root.wf-noaccent .wf-green-bg{background:${WF.ink}!important}
  .wf-root.wf-noaccent .wf-green-bd{border-color:${WF.ink}!important;color:${WF.ink}!important}
  .wf-root.wf-noaccent .wf-green-tx{color:${WF.ink}!important}
  /* clean-font toggle */
  .wf-root.wf-clean,.wf-root.wf-clean .wf-hand{font-family:'Plus Jakarta Sans',system-ui,sans-serif}
  `;
  document.head.appendChild(s);
}

// ── text placeholder bars ────────────────────────────────────
function WLines({ n = 3, w = '100%', gap = 9, h = 9, last = '70%', color }) {
  const c = color || WF.line;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap, width: w }}>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} style={{
          height: h, borderRadius: h, background: c,
          width: i === n - 1 && n > 1 ? last : '100%',
        }} />
      ))}
    </div>
  );
}

// ── handwritten heading (real text, sketchy font) ────────────
function WTitle({ children, size = 30, color, style, w }) {
  return (
    <div className="wf-hand" style={{
      fontSize: size, fontWeight: 700, lineHeight: 1.36, color: color || WF.ink,
      maxWidth: w, ...style,
    }}>{children}</div>
  );
}

// small label / eyebrow
function WLabel({ children, color, style }) {
  return (
    <div style={{
      fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase',
      color: color || WF.inkSoft, fontFamily: "'Plus Jakarta Sans',sans-serif",
      fontWeight: 600, ...style,
    }}>{children}</div>
  );
}

// ── image / photo placeholder: hatch fill + monospace label ──
function WImg({ label = 'imagem', h = 160, w = '100%', round, style }) {
  return (
    <div style={{
      width: w, height: h,
      border: `2px solid ${WF.lineDark}`,
      borderRadius: round != null ? round : SKETCH_RADIUS,
      background: `repeating-linear-gradient(45deg, ${WF.panel} 0 7px, ${WF.paper} 7px 14px)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden', ...style,
    }}>
      <span style={{
        fontFamily: "'Courier New', monospace", fontSize: 12, color: WF.inkSoft,
        background: WF.paper, padding: '3px 8px', borderRadius: 4,
        border: `1px solid ${WF.line}`, textAlign: 'center', maxWidth: '85%',
      }}>{label}</span>
    </div>
  );
}

// ── button ───────────────────────────────────────────────────
// variant: 'wpp' (green solid) | 'primary' (ink solid) | 'ghost' (outline)
function WBtn({ children, variant = 'ghost', full, size = 'md', style }) {
  const pad = size === 'lg' ? '15px 26px' : size === 'sm' ? '8px 14px' : '12px 20px';
  const fs = size === 'lg' ? 19 : size === 'sm' ? 14 : 16;
  let css = {};
  if (variant === 'wpp') css = { background: WF.green, color: WF.navy, border: `2px solid ${WF.green}` };
  else if (variant === 'primary') css = { background: WF.ink, color: WF.paper, border: `2px solid ${WF.ink}` };
  else css = { background: 'transparent', color: WF.ink, border: `2px solid ${WF.ink}` };
  const cls = 'wf-hand ' + (variant === 'wpp' ? 'wf-green-bg' : '');
  return (
    <span className={cls} style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      padding: pad, fontSize: fs, fontWeight: 700, borderRadius: SKETCH_RADIUS,
      width: full ? '100%' : 'auto', whiteSpace: 'nowrap', ...css, ...style,
    }}>{children}</span>
  );
}

// little WhatsApp glyph (simple — allowed: circle + check-ish)
function WppGlyph({ size = 16, color = '#15294c' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.3-.2-2.6.7.7-2.5-.2-.3A8 8 0 0 1 12 4zm-3 4.2c-.2 0-.5.1-.6.4-.2.4-.7 1.4 0 2.6s2 2.6 4 3.4c1.6.6 2 .5 2.4.5s1.2-.5 1.4-1 .2-.9.1-1l-.6-.3-1.4-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.1-.2.1-.4 0a5.6 5.6 0 0 1-2.6-2.3c-.1-.2 0-.3.1-.4l.4-.5.2-.4v-.4l-.6-1.4c-.2-.4-.3-.4-.5-.4h-.5z"/>
    </svg>
  );
}

// ── chips / pills / selos ────────────────────────────────────
function WPill({ children, accent, style }) {
  return (
    <span className={accent ? 'wf-green-bd' : ''} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '6px 12px', fontSize: 13, fontWeight: 600,
      border: `1.5px solid ${accent ? WF.green : WF.lineDark}`,
      color: accent ? WF.green : WF.inkSoft,
      borderRadius: 999, background: WF.paper, ...style,
    }}>{children}</span>
  );
}

// trust check item
function WCheck({ children, color }) {
  const c = color || WF.ink;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 14, color: c, fontWeight: 600 }}>
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8l3 3 6-7" />
      </svg>
      {children}
    </span>
  );
}

// circle avatar placeholder w/ initials
function WAvatar({ initials = 'MA', size = 44 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      border: `2px solid ${WF.lineDark}`, background: WF.panel,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700,
      fontSize: size * 0.32, color: WF.inkSoft, flexShrink: 0,
    }}>{initials}</div>
  );
}

function WStars({ n = 5, size = 14 }) {
  return (
    <div style={{ display: 'flex', gap: 3 }}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill={WF.inkSoft}>
          <path d="M10 1l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9 4.8 17.2l1-5.8L1.5 7.2l5.9-.9z" />
        </svg>
      ))}
    </div>
  );
}

// ── sticky-note annotation (only shows when root.wf-annot) ────
function WNote({ children, w = 220, rotate = -2, style }) {
  return (
    <div className="wf-note" style={{
      background: WF.note, color: WF.noteInk, width: w,
      padding: '11px 14px', fontSize: 14, lineHeight: 1.35,
      fontFamily: "'Kalam',cursive",
      boxShadow: '0 3px 10px rgba(0,0,0,0.14)',
      transform: `rotate(${rotate}deg)`, borderRadius: 2, ...style,
    }}>
      <span style={{ fontWeight: 700, marginRight: 5 }}>✎</span>{children}
    </div>
  );
}

// ── section scaffold: a labeled band on the page ─────────────
function WSection({ children, bg, pad = '34px 40px', style, label }) {
  return (
    <section style={{ background: bg || WF.paper, padding: pad, position: 'relative', ...style }}>
      {label && (
        <div style={{
          position: 'absolute', top: 8, left: 10, fontSize: 10, letterSpacing: 1,
          color: WF.inkSoft, fontFamily: "'Courier New',monospace", opacity: 0.55,
        }}>{label}</div>
      )}
      {children}
    </section>
  );
}

// divider line
function WRule({ color, style }) {
  return <div style={{ height: 2, background: color || WF.line, borderRadius: 2, ...style }} />;
}

Object.assign(window, {
  WF, WLines, WTitle, WLabel, WImg, WBtn, WppGlyph, WPill, WCheck,
  WAvatar, WStars, WNote, WSection, WRule,
});
