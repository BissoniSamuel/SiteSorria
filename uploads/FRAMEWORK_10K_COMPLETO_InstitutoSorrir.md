# FRAMEWORK SITES DE 10K — Instituto Sorrir
# Clínica Odontológica · Implante Dentário · Varginha, MG

---

## BRIEFING PREENCHIDO (Parte 1)

### 1. CLIENTE IDEAL
Mulher entre 55 e 70 anos, aposentada ou próxima da aposentadoria, renda R$2.000–3.500, ensino médio, Varginha e região. Perdeu dentes e usa prótese removível há anos com vergonha e desconforto. Gatilho de compra: amiga ou familiar que fez implante e ficou feliz. Pesquisa no Google e Facebook antes de contatar. Prefere WhatsApp a formulários. Maior medo: ser enganada, sentir dor ou não conseguir pagar.

### 2. PROMESSA ÚNICA
"Você descobre hoje se é candidata ao implante — sem sair de casa, sem compromisso e sem pagar nada."

### 3. CONVERSÃO ÚNICA
[X] Mandar WhatsApp — único CTA em todo o site. Mensagem pré-formatada: "Olá! Vi o site e quero saber mais sobre implante dentário."

### 4. PROVA DURA
- +500 implantes realizados em Varginha e região
- Avaliação 100% gratuita sem compromisso
- Resposta em até 5 minutos no WhatsApp
- CRO-MG registrado (credencial visível no rodapé)
- Especialistas certificados em implantodontia
- 3 depoimentos reais com nome, cidade e idade
- Cases de antes/depois com transformação visual
- Parcelamento facilitado sem entrada

### 5. REFERÊNCIAS VISUAIS
1. https://www.tehariodontologiaosasco.com.br — estrutura de seções, tom confiante, foco em implante, antes/depois
2. https://stripe.com — tipografia limpa, hierarquia visual, espaçamento generoso, cards com sombra
3. https://linear.app — gradiente escuro no hero, glassmorphism, animações suaves, azul profundo

### 6. PALETA E TIPOGRAFIA
Cores:
- Primária: #1A3B6E (azul clínica)
- Fundo: #FAFAF8 (creme neutro)
- Acento: #C9872A (dourado confiança)
- Neutra/texto: #0F1923

Fontes:
- Display: Playfair Display (seriedade, sofisticação, confiança)
- Body: Plus Jakarta Sans (legível, moderno, acessível)

### 7. TOM DE VOZ
"acolhedor, transparente" → "A gente entende que você tem medo. Por isso, explicamos tudo antes de você decidir qualquer coisa."

### 8. ESTRUTURA DE SEÇÕES
1. Barra de acessibilidade — A− / A+ para público sênior
2. Header sticky — logo + nav + botão WPP sempre visível
3. Hero — promessa + quiz qualificador ("descubra se você é candidata")
4. Como funciona — 4 passos que eliminam o medo do processo
5. FAQ — responde os 5 medos reais antes que ela pergunte
6. Antes e Depois — prova visual com SVG inline de 3 casos
7. Depoimentos — prova social com nome, cidade, idade
8. Sobre a clínica — CRO-MG, credenciais, humanização
9. CTA Final — reforço emocional + botão WPP grande
10. Footer + WPP flutuante fixo

### 9. COPY
- Headline: "Recupere seu sorriso com segurança e confiança."
- Subheadline: "Entendemos seus medos. Explicamos tudo com calma, sem pressão, antes de qualquer decisão."
- 3 bullets:
  1. Avaliação gratuita — você conhece a clínica sem pagar nada
  2. Procedimento sem dor — anestesia local, você não sente nada
  3. Parcelamos do seu jeito — sem entrada, cabe no seu orçamento
- CTA principal: "📱 Quero minha avaliação gratuita pelo WhatsApp"
- CTA secundário: "Ver como funciona ↓"
- Objeção FAQ-1: "O implante dói? Tenho muito medo da dor."

### 10. ENTREGA TÉCNICA
- Hospedagem: Vercel
- Stack: Vite + React + TypeScript + TailwindCSS + Framer Motion
- Integrações: WhatsApp Business, GA4, Meta Pixel
- Domínio: institutosorrrir.com.br
- Analytics: GA4 + evento no clique do WhatsApp

---

## PASSO 1 — CRÍTICA CONSTRUTIVA DO BRIEFING

**O que está claro e bem definido:**
- Persona muito bem definida (Maria, 63 anos, medos específicos, comportamento digital)
- Conversão única clara: só WhatsApp, sem ambiguidade
- Tom de voz coerente com o público sênior
- Paleta e tipografia justificadas, não apenas decorativas
- Copy da objeção FAQ-1 diretamente ligada ao maior medo da persona

**O que está vago ou pode melhorar:**
- "Parcelamos do seu jeito" é promessa sem número — falta especificar (ex: "em até 24x no cartão")
- A promessa única é racional demais para uma decisão emocional — considerar versão mais visceral
- Referência visual #2 (Stripe) e #3 (Linear) são B2B tech — risco de o resultado parecer frio demais para público de 63 anos

**Onde a promessa e a conversão não estão 100% coerentes com as seções:**
- O quiz qualificador no hero é excelente para conversão, mas precisa de resultado positivo que conecte diretamente ao botão WPP — sem passos intermediários
- A seção "Sobre a clínica" vem depois do FAQ e Antes/Depois — considerar antecipar as credenciais (CRO-MG) para antes do FAQ, pois a Maria precisa confiar antes de ler as respostas

**Inconsistências de tom:**
- "Instituto Sorrir" é nome premium mas o tom é acolhedor/popular — equilibrar para não parecer inacessível
- Evitar qualquer linguagem que remeta a marketing agressivo ("últimas vagas", "só hoje")

---

## PASSO 2 — PROMPT MESTRE GERADO
### (Cole direto no Claude Code com Vite)

---

Construa uma landing page completa para o **Instituto Sorrir** — clínica especializada em implante dentário em Varginha, MG. O público é mulher entre 55 e 70 anos, aposentada, que tem medo de dor, não sabe o preço e quer confiar antes de ir. Ela usa WhatsApp diariamente. A única conversão do site é abrir o WhatsApp com mensagem pré-formatada.

**STACK:**
```bash
npm create vite@latest . -- --template react-ts
npm install tailwindcss @tailwindcss/vite framer-motion lucide-react
```
Fontes Google no index.css: Playfair Display (títulos) + Plus Jakarta Sans (corpo).

**PALETA:**
- Primária: #1A3B6E · Fundo: #FAFAF8 · Acento: #C9872A · Texto: #0F1923
- WhatsApp/CTA: #25D366 · Hero escuro: #0D2347 · Azul claro: #E4EDFB

**REFERÊNCIAS VISUAIS:**
- tehariodontologiaosasco.com.br → estrutura de seções e tom confiante
- stripe.com → hierarquia, espaçamento, cards com sombra sutil
- linear.app → hero com gradiente escuro, glassmorphism no header

**ESTRUTURA — construa nessa ordem:**

1. **BARRA ACESSIBILIDADE** (topo, fundo #0D2347)
   "📍 Atendemos presencialmente em Varginha, MG" + botões A− e A+ que mudam font-size do html (min 14px, max 22px) + toast "Tamanho ajustado ✓"

2. **HEADER sticky** (glassmorphism backdrop-blur, bg-white/92, sombra ao scrollY>20)
   Logo: 🦷 + "Instituto Sorrir" (Playfair) + "Implante Dentário · Varginha"
   Nav: Como funciona · Dúvidas · Depoimentos · Sobre nós
   Botão: verde #25D366 "WhatsApp" com ícone SVG
   Mobile: hambúrguer animado com framer-motion

3. **HERO** (gradiente #0D2347→#1A3B6E, grid 2 colunas desktop / 1 mobile)

   COLUNA ESQUERDA:
   - Pill tag: "Especialistas em Implante Dentário"
   - H1 Playfair 52px: "Recupere seu sorriso com **segurança e confiança**" (negrito = #FFD97D)
   - Subtítulo 17px: "Entendemos seus medos. Explicamos tudo com calma, sem pressão, antes de qualquer decisão."
   - BOTÕES — flex-col mobile / flex-row desktop, gap-3, SEM sobreposição jamais:
     ```
     [📱 Quero minha avaliação gratuita pelo WhatsApp]  [Ver como funciona ↓]
     verde sólido #25D366 sombra verde                  ghost borda branca 30%
     ```
   - 4 selos check dourado: Avaliação gratuita · Sem dor · Parcelamos · Resposta 5min

   COLUNA DIREITA — Quiz Card (bg-white, rounded-3xl, sombra XL):
   - Eyebrow dourado: "✦ Quiz rápido"
   - Título: "Descubra se você é candidata ao implante"
   - 4 radio estilizados com hover translateX(2px):
     · Perdi um ou mais dentes
     · Uso prótese removível com desconforto
     · Ainda estou pesquisando
     · Não tenho problemas dentários
   - Botão azul "Ver meu resultado →"
   - Sem seleção → erro âmbar "Por favor, selecione uma opção"
   - Positivo → verde + link "Falar pelo WhatsApp agora →" (wa.me/5535999999999)
   - "Não tenho problemas" → âmbar acolhedor sem pressão
   - Entrada: motion.div slideUp y:24→0 opacity:0→1

4. **COMO FUNCIONA** (fundo branco, grid 4 cols → 2 tablet → 1 mobile)
   Linha conectora decorativa entre cards no desktop
   Cards com número circular #1A3B6E + emoji + título + descrição
   Hover: translateY(-5px) + sombra + border-blue-400
   - 1. 💬 Fale pelo WhatsApp — respondemos em até 5 minutos
   - 2. 🗓️ Avaliação gratuita — sem custo, você conhece a clínica
   - 3. 🔍 Exame e diagnóstico — explicamos tudo em linguagem simples
   - 4. 😊 Você decide sem pressa — só avançamos quando quiser

5. **FAQ accordion** (fundo #F3F1EE, max 1 aberto por vez)
   Ícone + → × rotate(45deg) spring ao abrir. Item ativo: border #1A3B6E + sombra azul.
   - "O implante dói? Tenho muito medo da dor." → Anestesia local, sem dor durante, leve desconforto 2-3 dias controlado com remédio simples. Pacientes ficam surpresas com o quanto foi tranquilo.
   - "Quanto custa? O plano de saúde cobre?" → Não atendemos convênio ou SUS. Parcelamos sem entrada. Valor exato após avaliação gratuita, sem surpresas.
   - "Com mais de 60 anos ainda dá para fazer implante?" → Sim! Idade não é impedimento. O que importa é saúde óssea. Temos muitas pacientes acima de 60 com excelentes resultados.
   - "Quantas consultas e quanto tempo demora?" → Casos simples: uma cirurgia. Processo completo 3-6 meses. Tudo explicado na avaliação.
   - "Como sei que a clínica é de confiança?" → CRO-MG registrado, especialistas em implantodontia, depoimentos reais com nome e cidade logo abaixo.

6. **ANTES E DEPOIS** (fundo branco, grid 3 cols → 2 → 1)
   Cada card: grid 2 colunas internas (antes|depois) + "VS" absoluto centralizado
   Label "ANTES" rgba(0,0,0,0.6) + "DEPOIS" #25D366
   ⚠️ APENAS SVG INLINE — zero URLs externas — desenhar rostos simples:
   ANTES: expressão séria, fundo cinza-azulado #C8D4E0, dente com gap visível
   DEPOIS: sorriso aberto, fundo verde suave #C8E6D4, dentes brancos completos, bochechas rosadas
   - Caso 1: mulher cabelo grisalho → Maria Aparecida, 64 anos, Implante unitário, 4 meses
     Quote: "Voltei a sorrir nas fotos com meus netos sem sentir vergonha."
   - Caso 2: mulher cabelo branco curto → Zilda Rodrigues, 67 anos, Reabilitação total, 6 meses
     Quote: "Parei de usar a prótese removível que me envergonhava há 3 anos."
   - Caso 3: homem grisalho nas têmporas → José da Silva, 61 anos, Implantes múltiplos, 5 meses
     Quote: "Voltei a comer o que quero sem dor ou desconforto."
   Quote: border-left 3px #C9872A, padding-left 12px, itálico
   CTA final: botão outline #1A3B6E "Quero um resultado assim também →"

7. **DEPOIMENTOS** (fundo #F3F1EE, grid 3 cols → 1 mobile)
   5 estrelas SVG fill #C9872A + aspas " grandes douradas + texto itálico
   Avatar iniciais #E4EDFB + nome bold + cidade + idade
   Hover: border #C9872A + translateY(-4px) + sombra

8. **SOBRE** (fundo branco, grid 2 cols → 1 mobile)
   Esquerda: card gradiente #E4EDFB→#F0F5FD com 🏥 centralizado em 72px
   Direita: H2 Playfair "Uma clínica feita para quem merece respostas, não pressão"
   2 parágrafos humanizados + 4 badges #E4EDFB:
   ✓ CRO-MG Registrado · ✓ +500 implantes · ✓ Especialistas certificados · ✓ Atendimento humanizado

9. **CTA FINAL** (gradiente #0D2347→#1A3B6E, text-center)
   H2 Playfair 44px: "Pronta para dar o primeiro passo?"
   Parágrafo: "Não precisa decidir nada agora. Só mande uma mensagem — a gente cuida do resto com carinho."
   Botão verde grande padding 18px 40px rounded-xl sombra animada hover
   3 meta-infos row: Avaliação 100% gratuita · Resposta em 5 min · Sem compromisso

10. **FOOTER** (fundo #0B1D3A, grid 3 cols → 1 mobile)
    Marca + Navegação + Contato
    Rodapé: "© 2026 Instituto Sorrir · CRO-MG Registrado"
    "Protótipo Funcional — Design de Interação · CEFET-MG Campus VIII Varginha"

11. **WPP FLUTUANTE** (fixed bottom-7 right-7, z-50)
    Balão: "Posso te ajudar? 😊 / Tire suas dúvidas sem compromisso."
    Balão some após 9s com fade-out opacity:0 transition 500ms
    Botão circular #25D366, ícone WPP SVG, hover scale(1.1) spring

**COMPORTAMENTO GLOBAL:**
- Barra progresso leitura no topo: height 3px, gradiente #2554A0→#C9872A, z-9999
- Todo CTA abre wa.me/5535999999999 com texto pré-formatado
- Animações entrada: useInView + motion.div opacity:0→1 y:30→0 duration 500ms
- Smooth scroll em todos os links âncora
- Comentar no código: // H1, // H4 etc (10 heurísticas de Nielsen obrigatórias)

**REGRAS ABSOLUTAS:**
- SVG inline — zero URLs externas
- Botões hero: flex-col mobile / flex-row desktop — sem sobreposição
- FAQ: máximo 1 item aberto por vez
- Quiz: bloquear submit sem seleção
- Rodar sem erros: npm run dev + npx tsc --noEmit

**EXECUTE NESSA ORDEM:**
1. Vite + Tailwind + fontes Google no index.css
2. tailwind.config.ts com paleta completa
3. hooks: useScrollProgress + useFontSize
4. ui: Button.tsx (variantes wpp/primary/ghost/outline) + Toast.tsx
5. layout: Header.tsx + Footer.tsx
6. sections: A11yBar → Hero → HowItWorks → FAQ → BeforeAfter → Testimonials → About → CtaFinal → WppFloat
7. App.tsx montando tudo
8. npx tsc --noEmit → corrigir erros
9. npm run dev → confirmar no navegador

---

## PARTE 5 — 3 REFINOS PADRÃO
### (Use após a primeira versão gerada, em sequência)

**Refino 1 — Hero (cirúrgico)**
```
No hero, três ajustes:
1. Os dois botões precisam ter hierarquia visual clara — o botão WhatsApp deve ser 
   visivelmente mais importante. Aumenta o padding do primário para py-4 px-8 e reduz 
   o secundário para py-3 px-6 com texto 14px. Mantém o gap-3 entre eles.
2. A headline está correta mas o peso visual precisa equilibrar — "segurança e confiança" 
   em itálico Playfair em vez de negrito, mantendo a cor #FFD97D.
3. Os 4 selos de trust abaixo dos botões estão colados — empurra 28px pra baixo e 
   separa cada item com um divisor vertical de 1px rgba(255,255,255,0.2) ao invés 
   de bullet point.
```

**Refino 2 — Quiz Card (conversão máxima)**
```
No Quiz Card do hero, três ajustes:
1. O resultado positivo precisa de um botão WPP imediato dentro do card — não só 
   um link de texto. Adiciona botão verde #25D366 "Falar pelo WhatsApp agora →" 
   com ícone, width 100%, logo abaixo da mensagem de sucesso.
2. As opções de rádio precisam de estado visual mais claro — quando selecionada, 
   adiciona background #E4EDFB + border 2px #2554A0 + checkmark dourado à direita.
3. O botão "Ver meu resultado" deve ficar desabilitado visualmente (opacity 60%, 
   cursor not-allowed) enquanto nenhuma opção estiver selecionada, e habilitar 
   com transição suave ao selecionar qualquer opção.
```

**Refino 3 — Conversão (foco no objetivo)**
```
Quero turbinar a conversão em 3 pontos:
1. O botão flutuante WPP após 9s (quando o balão some) deve mostrar um label 
   animado que aparece após 5 segundos parado na página: "Tire sua dúvida em 2min" 
   em balão branco pequeno com seta, que some ao hover.
2. No CTA Final, abaixo do botão principal, adiciona uma linha discreta com ícone 
   de relógio: "⏱ Última resposta há 3 minutos" — número aleatório entre 1 e 8 
   gerado no primeiro render com Math.floor.
3. Faz um teste completo: clica em cada CTA da página e confirma que todos abrem 
   o WhatsApp com a mensagem pré-formatada correta. Se qualquer um der erro, corrige 
   antes de exportar.
Quando estiver bom, roda npm run build e confirma que compila sem erros.
```
