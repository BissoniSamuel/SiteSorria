// wf-directions.jsx — three structural directions for Instituto Sorrir.
// Each composes shared sections (wf-sections.jsx) + its own hero.
// Page width 900. Exports DirA / DirB / DirC to window.

const {
  WLines: _L, WTitle: _T, WLabel: _Lb, WImg: _Img, WBtn: _B, WppGlyph: _Wpp,
  WPill: _P, WCheck: _Ck, WNote: _N, WSection: _S, WAvatar: _Av, WStars: _St,
  WA11yBar: _A11y, WHeader: _H, WQuizCard: _Quiz, WHowItWorks: _How,
  WCredStrip: _Cred, WFAQ: _FAQ, WBeforeAfter: _BA, WTestimonials: _Tst,
  WAbout: _About, WCtaFinal: _CTA, WFooter: _Ft, WWppFloat: _Float,
} = window;
const C = window.WF;

const HERO_BG = 'linear-gradient(158deg, #0d2347 0%, #1a3b6e 100%)';

// page wrapper: fixed width, relative for the floating WhatsApp
function WPage({ children }) {
  return (
    <div style={{ width: 900, background: C.paper, position: 'relative', fontFamily: "'Kalam',cursive", color: C.ink }}>
      {/* reading-progress bar */}
      <div style={{ height: 4, background: `linear-gradient(90deg, #2554a0 40%, ${C.line} 40%)` }} />
      {children}
      <_Float />
    </div>
  );
}

// trust selos divided by vertical rules
function TrustRow({ light }) {
  const items = ['Avaliação gratuita', 'Sem dor', 'Parcelamos', 'Resposta em 5 min'];
  const col = light ? 'rgba(255,255,255,.9)' : C.ink;
  const div = light ? 'rgba(255,255,255,.25)' : C.line;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginTop: 26 }}>
      {items.map((it, i) => (
        <React.Fragment key={it}>
          {i > 0 && <span style={{ width: 1, height: 16, background: div }} />}
          <_Ck color={col}>{it}</_Ck>
        </React.Fragment>
      ))}
    </div>
  );
}

// =====================================================================
// DIRECTION A — Quiz-led / Conversão (ordem original do briefing)
// =====================================================================
function HeroA() {
  return (
    <div style={{ background: HERO_BG, color: '#fff', padding: '44px 40px', position: 'relative' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 34, alignItems: 'center' }}>
        <div>
          <_P style={{ background: 'rgba(255,255,255,.1)', border: '1.5px solid rgba(255,255,255,.4)', color: '#fff' }}>Especialistas em Implante Dentário</_P>
          <_T size={44} color="#fff" style={{ margin: '18px 0 0' }}>
            Recupere seu sorriso com <span style={{ fontStyle: 'italic', color: '#ffd97d' }}>segurança e confiança</span>
          </_T>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,.82)', marginTop: 14, fontFamily: "'Plus Jakarta Sans',sans-serif", lineHeight: 1.5, maxWidth: 420 }}>
            Entendemos seus medos. Explicamos tudo com calma, sem pressão, antes de qualquer decisão.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
            <_B variant="wpp" size="lg"><_Wpp size={17} /> Quero minha avaliação gratuita</_B>
            <_B variant="ghost" style={{ borderColor: 'rgba(255,255,255,.5)', color: '#fff' }}>Ver como funciona ↓</_B>
          </div>
          <TrustRow light />
        </div>
        <_Quiz />
      </div>
      <_N w={210} rotate={-3} style={{ position: 'absolute', bottom: -26, left: 30 }}>
        Direção A — Quiz no hero. Conversão começa no primeiro scroll.
      </_N>
    </div>
  );
}

function DirA() {
  return (
    <WPage>
      <_A11y />
      <_H />
      <HeroA />
      <_How />
      <_FAQ />
      <_BA />
      <_Tst />
      <_About />
      <_CTA />
      <_Ft />
    </WPage>
  );
}

// =====================================================================
// DIRECTION B — Confiança primeiro (credenciais antes do FAQ)
// =====================================================================
function HeroB() {
  return (
    <div style={{ background: HERO_BG, color: '#fff', padding: '46px 40px 0', position: 'relative', textAlign: 'center' }}>
      <_P style={{ background: 'rgba(255,255,255,.1)', border: '1.5px solid rgba(255,255,255,.4)', color: '#fff' }}>Clínica de implante · Varginha, MG</_P>
      <_T size={46} color="#fff" style={{ margin: '20px auto 0', maxWidth: 620 }}>
        A gente entende seu medo — e <span style={{ fontStyle: 'italic', color: '#ffd97d' }}>explica tudo</span> antes de você decidir
      </_T>
      <div style={{ display: 'flex', gap: 12, marginTop: 50, justifyContent: 'center', flexWrap: 'wrap' }}>
        <_B variant="wpp" size="lg"><_Wpp size={17} /> Falar pelo WhatsApp</_B>
        <_B variant="ghost" style={{ borderColor: 'rgba(255,255,255,.5)', color: '#fff' }}>Ver depoimentos ↓</_B>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 26 }}><TrustRow light /></div>
      {/* photo band bleeding into next section */}
      <div style={{ marginTop: 34, transform: 'translateY(2px)' }}>
        <_Img label="paciente 60+ sorrindo · clima acolhedor, luz quente" h={210} round={0} style={{ borderRadius: '18px 18px 0 0', borderBottom: 'none' }} />
      </div>
      <_N w={216} rotate={3} style={{ position: 'absolute', top: 24, right: 26 }}>
        Direção B — hero emocional, 1 só CTA. Sem quiz aqui.
      </_N>
    </div>
  );
}

function QuizSection() {
  return (
    <_S label="QUIZ QUALIFICADOR" pad="40px 40px">
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <_Lb style={{ marginBottom: 8 }}>2 perguntas rápidas</_Lb>
          <_T size={30}>Será que você é candidata ao implante?</_T>
        </div>
        <_Quiz />
      </div>
    </_S>
  );
}

function DirB() {
  return (
    <WPage>
      <_A11y />
      <_H />
      <HeroB />
      {/* trust-first: credentials + about pulled up BEFORE faq / before-after */}
      <_Cred />
      <_About />
      <_S label="POR QUE CONFIAR" bg={C.panel} pad="6px 40px 30px" style={{ textAlign: 'center' }}>
        <_N w={260} rotate={-1.5} style={{ display: 'inline-block', margin: '14px auto 0' }}>
          A crítica do briefing: a Maria precisa CONFIAR antes de ler respostas. Por isso credenciais sobem pra cá.
        </_N>
      </_S>
      <QuizSection />
      <_How />
      <_BA />
      <_Tst />
      <_FAQ />
      <_CTA />
      <_Ft />
    </WPage>
  );
}

// =====================================================================
// DIRECTION C — Transformação primeiro (antes/depois é o gancho)
// =====================================================================
function MiniBeforeAfter() {
  return (
    <div className="wf-sketch" style={{ padding: 14, background: C.paper }}>
      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <div>
          <_Img label="ANTES · prótese" h={150} />
          <div style={{ fontSize: 10, letterSpacing: 1, color: C.inkSoft, textAlign: 'center', marginTop: 5, fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700 }}>ANTES</div>
        </div>
        <div>
          <_Img label="DEPOIS · sorriso" h={150} />
          <div className="wf-green-tx" style={{ fontSize: 10, letterSpacing: 1, color: C.green, textAlign: 'center', marginTop: 5, fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700 }}>DEPOIS</div>
        </div>
        <span style={{
          position: 'absolute', top: '42%', left: '50%', transform: 'translate(-50%,-50%)',
          width: 34, height: 34, borderRadius: '50%', background: C.ink, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700,
          fontFamily: "'Plus Jakarta Sans',sans-serif",
        }}>VS</span>
      </div>
      <p style={{ fontStyle: 'italic', fontSize: 14, margin: '13px 0 0', textAlign: 'center' }}>"Voltei a sorrir nas fotos com meus netos." — Maria, 64</p>
    </div>
  );
}

function HeroC() {
  return (
    <div style={{ background: HERO_BG, color: '#fff', padding: '44px 40px', position: 'relative' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.92fr', gap: 32, alignItems: 'center' }}>
        <div>
          <_P style={{ background: 'rgba(255,255,255,.1)', border: '1.5px solid rgba(255,255,255,.4)', color: '#fff' }}>+500 transformações em Varginha</_P>
          <_T size={43} color="#fff" style={{ margin: '18px 0 0' }}>
            Veja o que um sorriso novo <span style={{ fontStyle: 'italic', color: '#ffd97d' }}>muda numa vida</span>
          </_T>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,.82)', marginTop: 14, fontFamily: "'Plus Jakarta Sans',sans-serif", lineHeight: 1.5, maxWidth: 400 }}>
            Resultados reais de pacientes como você. Comece pela prova — depois a gente conversa, sem pressão.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
            <_B variant="wpp" size="lg"><_Wpp size={17} /> Quero esse resultado também</_B>
          </div>
          <TrustRow light />
        </div>
        <MiniBeforeAfter />
      </div>
      <_N w={220} rotate={-3} style={{ position: 'absolute', bottom: -26, left: 30 }}>
        Direção C — abre pela transformação. Prova emocional primeiro, conversa depois.
      </_N>
    </div>
  );
}

function InlineQuizBand() {
  return (
    <_S label="MICRO-CONVERSÃO" bg="#0d2347" pad="36px 40px" style={{ color: '#fff' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.9fr', gap: 30, alignItems: 'center' }}>
        <div>
          <_Lb color="#ffd97d" style={{ marginBottom: 10 }}>Pronta pra começar a sua?</_Lb>
          <_T size={30} color="#fff" style={{ marginBottom: 12 }}>Descubra em 30 segundos se você é candidata</_T>
          <p style={{ color: 'rgba(255,255,255,.78)', fontSize: 15, fontFamily: "'Plus Jakarta Sans',sans-serif", lineHeight: 1.5 }}>
            Responda uma pergunta e a gente te leva direto pro WhatsApp com tudo pronto.
          </p>
        </div>
        <_Quiz />
      </div>
    </_S>
  );
}

function DirC() {
  return (
    <WPage>
      <_A11y />
      <_H />
      <HeroC />
      {/* proof-first: full gallery + testimonials right after hero */}
      <_BA />
      <_Tst />
      <InlineQuizBand />
      <_How />
      <_FAQ />
      <_Cred />
      <_About />
      <_CTA />
      <_Ft />
    </WPage>
  );
}

Object.assign(window, { WPage, DirA, DirB, DirC });
