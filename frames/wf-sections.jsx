// wf-sections.jsx — shared wireframe sections for Instituto Sorrir.
// Each direction (A/B/C) arranges these + supplies its own hero.
// Uses primitives from wf-kit.jsx (loaded first). Exports to window.

const { WLines, WTitle, WLabel, WImg, WBtn, WppGlyph, WPill, WCheck,
        WAvatar, WStars, WNote, WSection, WRule } = window;
const _WF = window.WF;

// ── accessibility bar ────────────────────────────────────────
function WA11yBar() {
  return (
    <div style={{
      background: '#0d2347', color: 'rgba(255,255,255,.92)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '7px 40px', fontSize: 13, fontFamily: "'Plus Jakarta Sans',sans-serif",
    }}>
      <span>📍 Atendemos presencialmente em Varginha, MG</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ opacity: .7 }}>Tamanho do texto</span>
        {['A−', 'A+'].map((t) => (
          <span key={t} style={{
            border: '1.5px solid rgba(255,255,255,.45)', borderRadius: 6,
            padding: '2px 9px', fontWeight: 700, fontFamily: "'Kalam',cursive",
          }}>{t}</span>
        ))}
      </span>
    </div>
  );
}

// ── header ───────────────────────────────────────────────────
function WHeader({ centered }) {
  const nav = ['Como funciona', 'Dúvidas', 'Depoimentos', 'Sobre nós'];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 40px', borderBottom: `2px solid ${_WF.line}`, background: _WF.paper,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{
          width: 34, height: 34, borderRadius: '50%', border: `2px solid ${_WF.ink}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17,
        }}>🦷</span>
        <span style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <span className="wf-hand" style={{ fontSize: 22, fontWeight: 700, lineHeight: 1 }}>Instituto Sorrir</span>
          <span style={{ fontSize: 10.5, color: _WF.inkSoft, letterSpacing: .5, whiteSpace: 'nowrap', lineHeight: 1 }}>Implante Dentário · Varginha</span>
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
        {!centered && (
          <div style={{ display: 'flex', gap: 18 }}>
            {nav.map((n) => (
              <span key={n} style={{ fontSize: 14, color: _WF.inkSoft, fontWeight: 600 }}>{n}</span>
            ))}
          </div>
        )}
        <WBtn variant="wpp" size="sm"><WppGlyph size={14} /> WhatsApp</WBtn>
      </div>
    </div>
  );
}

// ── quiz card (the qualifier) ────────────────────────────────
function WQuizCard({ compact }) {
  const opts = [
    'Perdi um ou mais dentes',
    'Uso prótese removível com desconforto',
    'Ainda estou pesquisando',
    'Não tenho problemas dentários',
  ];
  return (
    <div className="wf-sketch" style={{ padding: 22, background: _WF.paper, position: 'relative' }}>
      <WLabel color={_WF.green} style={{ marginBottom: 8 }}>✦ Quiz rápido</WLabel>
      <WTitle size={24} style={{ marginBottom: 14 }}>Descubra se você é candidata ao implante</WTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {opts.map((o, i) => (
          <div key={o} style={{
            display: 'flex', alignItems: 'center', gap: 11, padding: '13px 13px',
            border: `2px solid ${i === 0 ? _WF.green : _WF.line}`,
            background: i === 0 ? _WF.greenSoft : _WF.paper,
            borderRadius: '12px 7px 12px 7px / 7px 12px 7px 12px',
          }} className={i === 0 ? 'wf-green-bd' : ''}>
            <span style={{
              width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
              border: `2px solid ${i === 0 ? _WF.green : _WF.lineDark}`,
              background: i === 0 ? _WF.green : 'transparent',
            }} />
            <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.2 }}>{o}</span>
            {i === 0 && <span style={{ marginLeft: 'auto', color: _WF.green, fontWeight: 700 }}>✓</span>}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16 }}>
        <WBtn variant="wpp" full size="md"><WppGlyph size={15} /> Falar pelo WhatsApp agora →</WBtn>
      </div>
      <p style={{ fontSize: 11.5, color: _WF.inkSoft, textAlign: 'center', marginTop: 10, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
        resultado positivo → CTA verde direto · sem passos no meio
      </p>
      <WNote w={190} rotate={3} style={{ position: 'absolute', top: -22, right: -120 }}>
        Quiz = qualifica E aquece. Resultado leva direto pro WhatsApp.
      </WNote>
    </div>
  );
}

// ── how it works (4 steps) ───────────────────────────────────
function WHowItWorks() {
  const steps = [
    ['💬', 'Fale pelo WhatsApp', 'Respondemos em até 5 minutos'],
    ['🗓️', 'Avaliação gratuita', 'Sem custo, você conhece a clínica'],
    ['🔍', 'Exame e diagnóstico', 'Explicamos tudo em linguagem simples'],
    ['😊', 'Você decide sem pressa', 'Só avançamos quando você quiser'],
  ];
  return (
    <WSection label="04 · COMO FUNCIONA">
      <div style={{ textAlign: 'center', marginBottom: 26 }}>
        <WLabel style={{ marginBottom: 8 }}>Passo a passo</WLabel>
        <WTitle size={30}>Como funciona — sem mistério, sem medo</WTitle>
      </div>
      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <div style={{ position: 'absolute', top: 26, left: '12%', right: '12%', height: 2, background: _WF.line, borderRadius: 2 }} />
        {steps.map(([ico, t, d], i) => (
          <div key={t} className="wf-sketch" style={{ padding: '18px 14px', textAlign: 'center', background: _WF.paper, position: 'relative' }}>
            <div style={{
              width: 38, height: 38, borderRadius: '50%', background: '#0d2347', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px',
              fontFamily: "'Kalam',cursive", fontWeight: 700, fontSize: 17,
            }}>{i + 1}</div>
            <div style={{ fontSize: 26, marginBottom: 6 }}>{ico}</div>
            <WTitle size={19} style={{ marginBottom: 8 }}>{t}</WTitle>
            <p style={{ fontSize: 13, color: _WF.inkSoft, fontFamily: "'Plus Jakarta Sans',sans-serif", lineHeight: 1.4, margin: 0 }}>{d}</p>
          </div>
        ))}
      </div>
    </WSection>
  );
}

// ── credentials / trust strip ────────────────────────────────
function WCredStrip() {
  const items = [
    ['CRO-MG', 'Registrado'],
    ['+500', 'implantes realizados'],
    ['5 min', 'resposta no WhatsApp'],
    ['100%', 'avaliação gratuita'],
  ];
  return (
    <WSection bg={_WF.panel} pad="22px 40px" label="CREDENCIAIS">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {items.map(([big, small]) => (
          <div key={big} style={{ textAlign: 'center' }}>
            <div className="wf-hand" style={{ fontSize: 30, fontWeight: 700, lineHeight: 1 }}>{big}</div>
            <div style={{ fontSize: 12.5, color: _WF.inkSoft, marginTop: 4, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{small}</div>
          </div>
        ))}
      </div>
    </WSection>
  );
}

// ── FAQ accordion (first open) ───────────────────────────────
function WFAQ() {
  const qs = [
    'O implante dói? Tenho muito medo da dor.',
    'Quanto custa? O plano de saúde cobre?',
    'Com mais de 60 anos ainda dá pra fazer implante?',
    'Quantas consultas e quanto tempo demora?',
    'Como sei que a clínica é de confiança?',
  ];
  return (
    <WSection bg={_WF.panel} label="05 · FAQ — RESPONDE OS 5 MEDOS">
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <WLabel style={{ marginBottom: 8 }}>Antes que você pergunte</WLabel>
        <WTitle size={30}>Suas maiores dúvidas, respondidas com calma</WTitle>
      </div>
      <div style={{ maxWidth: 660, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 11 }}>
        {qs.map((q, i) => (
          <div key={q} className="wf-sketch" style={{
            padding: '15px 18px', background: _WF.paper,
            borderColor: i === 0 ? '#0d2347' : _WF.ink,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
              <span style={{ fontSize: 16, fontWeight: 700 }}>{q}</span>
              <span className="wf-hand" style={{ fontSize: 24, fontWeight: 700, transform: i === 0 ? 'rotate(45deg)' : 'none', color: i === 0 ? '#0d2347' : _WF.inkSoft }}>+</span>
            </div>
            {i === 0 && (
              <div style={{ marginTop: 13 }}>
                <WLines n={3} last="55%" />
              </div>
            )}
          </div>
        ))}
      </div>
    </WSection>
  );
}

// ── before & after (3 cases) ─────────────────────────────────
function WBeforeAfter({ teaser }) {
  const cases = [
    ['Maria Aparecida, 64', 'Implante unitário · 4 meses', '"Voltei a sorrir nas fotos com meus netos."'],
    ['Zilda Rodrigues, 67', 'Reabilitação total · 6 meses', '"Parei de usar a prótese que me envergonhava."'],
    ['José da Silva, 61', 'Implantes múltiplos · 5 meses', '"Voltei a comer o que quero sem dor."'],
  ];
  const shown = teaser ? cases.slice(0, teaser) : cases;
  return (
    <WSection label="06 · ANTES E DEPOIS">
      <div style={{ textAlign: 'center', marginBottom: 26 }}>
        <WLabel style={{ marginBottom: 8 }}>Prova visual</WLabel>
        <WTitle size={30}>Transformações reais de quem confiou na gente</WTitle>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${shown.length},1fr)`, gap: 18 }}>
        {cases.slice(0, shown.length).map(([name, proc, quote]) => (
          <div key={name} className="wf-sketch" style={{ padding: 14, background: _WF.paper }}>
            <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div>
                <WImg label="rosto sério · gap" h={120} />
                <div style={{ fontSize: 10, letterSpacing: 1, color: _WF.inkSoft, textAlign: 'center', marginTop: 5, fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700 }}>ANTES</div>
              </div>
              <div>
                <WImg label="sorriso completo" h={120} />
                <div className="wf-green-tx" style={{ fontSize: 10, letterSpacing: 1, color: _WF.green, textAlign: 'center', marginTop: 5, fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700 }}>DEPOIS</div>
              </div>
              <span style={{
                position: 'absolute', top: '38%', left: '50%', transform: 'translate(-50%,-50%)',
                width: 30, height: 30, borderRadius: '50%', background: _WF.ink, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700,
                fontFamily: "'Plus Jakarta Sans',sans-serif",
              }}>VS</span>
            </div>
            <div style={{ borderLeft: `3px solid ${_WF.inkSoft}`, paddingLeft: 11, margin: '14px 0 12px' }}>
              <p style={{ fontStyle: 'italic', fontSize: 14, margin: 0, lineHeight: 1.4 }}>{quote}</p>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{name}</div>
            <div style={{ fontSize: 12, color: _WF.inkSoft, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{proc}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: 24 }}>
        <WBtn variant="ghost">Quero um resultado assim também →</WBtn>
      </div>
    </WSection>
  );
}

// ── testimonials ─────────────────────────────────────────────
function WTestimonials() {
  const t = [
    ['MA', 'Maria A.', 'Varginha · 64 anos'],
    ['ZR', 'Zilda R.', 'Três Pontas · 67 anos'],
    ['JS', 'José S.', 'Varginha · 61 anos'],
  ];
  return (
    <WSection bg={_WF.panel} label="07 · DEPOIMENTOS">
      <div style={{ textAlign: 'center', marginBottom: 26 }}>
        <WLabel style={{ marginBottom: 8 }}>Quem já passou por aqui</WLabel>
        <WTitle size={30}>O que nossas pacientes dizem</WTitle>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
        {t.map(([ini, name, meta]) => (
          <div key={name} className="wf-sketch" style={{ padding: 18, background: _WF.paper }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <WStars />
              <span className="wf-hand" style={{ fontSize: 40, lineHeight: .7, color: _WF.line }}>”</span>
            </div>
            <div style={{ margin: '12px 0 16px' }}><WLines n={4} last="60%" /></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <WAvatar initials={ini} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{name}</div>
                <div style={{ fontSize: 12, color: _WF.inkSoft, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{meta}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </WSection>
  );
}

// ── about ────────────────────────────────────────────────────
function WAbout() {
  const badges = ['CRO-MG Registrado', '+500 implantes', 'Especialistas certificados', 'Atendimento humanizado'];
  return (
    <WSection label="08 · SOBRE A CLÍNICA">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 30, alignItems: 'center' }}>
        <WImg label="🏥 fachada / equipe da clínica" h={240} />
        <div>
          <WLabel style={{ marginBottom: 10 }}>Sobre nós</WLabel>
          <WTitle size={28} style={{ marginBottom: 16 }}>Uma clínica feita pra quem merece respostas, não pressão</WTitle>
          <WLines n={4} last="80%" />
          <div style={{ height: 14 }} />
          <WLines n={3} last="55%" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, marginTop: 20 }}>
            {badges.map((b) => <WCheck key={b}>{b}</WCheck>)}
          </div>
        </div>
      </div>
    </WSection>
  );
}

// ── final CTA ────────────────────────────────────────────────
function WCtaFinal() {
  return (
    <WSection bg="#0d2347" pad="48px 40px" style={{ textAlign: 'center', color: '#fff' }} label="09 · CTA FINAL">
      <WTitle size={36} color="#fff" style={{ marginBottom: 14 }}>Pronta pra dar o primeiro passo?</WTitle>
      <p style={{ maxWidth: 520, margin: '0 auto 24px', color: 'rgba(255,255,255,.8)', fontSize: 16, fontFamily: "'Plus Jakarta Sans',sans-serif", lineHeight: 1.5 }}>
        Não precisa decidir nada agora. Só mande uma mensagem — a gente cuida do resto com carinho.
      </p>
      <WBtn variant="wpp" size="lg"><WppGlyph size={18} /> Quero minha avaliação gratuita</WBtn>
      <div style={{ display: 'flex', gap: 28, justifyContent: 'center', marginTop: 22, color: 'rgba(255,255,255,.75)', fontSize: 13, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
        <span>✓ 100% gratuita</span><span>✓ Resposta em 5 min</span><span>✓ Sem compromisso</span>
      </div>
    </WSection>
  );
}

// ── footer ───────────────────────────────────────────────────
function WFooter() {
  return (
    <footer style={{ background: '#0b1d3a', color: 'rgba(255,255,255,.7)', padding: '34px 40px 22px', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 24, marginBottom: 22 }}>
        <div>
          <div className="wf-hand" style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>🦷 Instituto Sorrir</div>
          <div style={{ marginTop: 10 }}><WLines n={2} last="70%" color="rgba(255,255,255,.22)" /></div>
        </div>
        <div><WLabel color="rgba(255,255,255,.5)" style={{ marginBottom: 10 }}>Navegação</WLabel><WLines n={4} last="60%" color="rgba(255,255,255,.22)" /></div>
        <div><WLabel color="rgba(255,255,255,.5)" style={{ marginBottom: 10 }}>Contato</WLabel><WLines n={3} last="80%" color="rgba(255,255,255,.22)" /></div>
      </div>
      <WRule color="rgba(255,255,255,.14)" style={{ marginBottom: 14 }} />
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,.5)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <span>© 2026 Instituto Sorrir · CRO-MG Registrado</span>
        <span>Protótipo Funcional · CEFET-MG Campus VIII Varginha</span>
      </div>
    </footer>
  );
}

// ── floating WhatsApp (overlay inside page) ──────────────────
function WWppFloat() {
  return (
    <div style={{ position: 'absolute', bottom: 22, right: 22, zIndex: 30, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
      <div className="wf-sketch" style={{ padding: '10px 14px', maxWidth: 210, background: _WF.paper, fontSize: 13 }}>
        <strong>Posso te ajudar? 😊</strong><br />Tire suas dúvidas sem compromisso.
      </div>
      <div className="wf-green-bg" style={{
        width: 58, height: 58, borderRadius: '50%', background: _WF.green,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 6px 18px rgba(0,0,0,.25)',
      }}><WppGlyph size={28} /></div>
    </div>
  );
}

Object.assign(window, {
  WA11yBar, WHeader, WQuizCard, WHowItWorks, WCredStrip, WFAQ,
  WBeforeAfter, WTestimonials, WAbout, WCtaFinal, WFooter, WWppFloat,
});
