# Base de conhecimento: sites imersivos para negócios locais

Pesquisa feita em 10/12/2026. Serve de referência para todos os sites que vamos construir.

---

## 1. Fontes e como usar cada uma

| Fonte | O que é | Como entra no nosso fluxo |
|---|---|---|
| **skills.sh** (Vercel) | Diretório aberto de skills para agentes. Instala com `npx skills add dono/repo` | Instalar skills de design/motion no projeto (`--skill '*' --agent claude-code -y`) |
| **getdesign.md** | Catálogo de DESIGN.md de sites famosos. Arquivos gratuitos em `github.com/VoltAgent/awesome-design-md` (`design-md/<site>/DESIGN.md`, licença MIT) | Escolher uma referência visual, copiar o DESIGN.md e adaptar a paleta/tipo para o cliente |
| **21st.dev** | +12 mil componentes React + Tailwind (padrão shadcn). URL: `21st.dev/@autor/components/slug` | Fonte de padrões (hero, background, scroll, cards). Plano grátis: 2 cópias/dia; o MCP grátis busca metadados, a cópia de código é limitada |
| **MotionSites** | Prompts pagos de sites animados (US$ 49 a 399) por nicho: imobiliária, restaurante, saúde, carros, moda, viagem | Só a vitrine é pública. Usamos como referência de nichos e de estrutura, não copiamos prompts |

### Skills de design mais usadas no skills.sh (para instalar quando fizer sentido)
- `anthropics/skills` → **frontend-design** (1,2M installs)
- `vercel-labs/agent-skills` → **web-design-guidelines** (espaçamento, tipo, acessibilidade)
- `leonxlnx/taste-skill` → **design-taste-frontend**, **high-end-visual-design** (luxo/editorial), **minimalist-ui**
- `pbakaus/impeccable` → **polish**, **critique**, **bolder**, **delight**, **distill**, **quieter**
- `nextlevelbuilder/ui-ux-pro-max-skill` → **ui-ux-pro-max**
- `emilkowalski/skills` → **instalada neste projeto** (ver seção 2)

---

## 2. Skill instalada: emilkowalski/skills (22 sub-skills em `.claude/skills/`)

Para sites (web), as que importam:

| Skill | Quando usar |
|---|---|
| `animate` | Criar qualquer animação do zero (tem receitas: botão, modal, drawer, stagger, scroll reveal) |
| `choreograph` | Entrada do hero, staggers, várias coisas se movendo juntas |
| `emil-design-eng` | Polimento: hover, press, clip-path, detalhes invisíveis |
| `apple-design` | Movimento físico, springs, materiais translúcidos, tipografia |
| `animation-performance` | Animação travando / escolha de propriedade |
| `find-animation-opportunities` | "O que mais dá pra animar aqui?" |
| `review-animations` / `improve-animations` | Revisão final do motion |
| `remove-animations` | Site "pesado", animação demais |
| `fix-layout-shift` | CLS, conteúdo pulando no carregamento |
| `mobile-native` | Ajustes de celular (100vh, tap highlight, hover preso) |
| `break-ui` | Testar com dados extremos |
| `animation-vocabulary` | Dar nome certo a um efeito |

### Regras de ouro extraídas
**Easing (nunca usar `ease-in` em UI):**
```css
--ease-out:    cubic-bezier(0.23, 1, 0.32, 1);     /* entradas e saídas */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);    /* movimento na tela */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);     /* gavetas, estilo iOS */
```
**Duração:** botão 100–160ms · tooltip 125–200ms · dropdown 150–250ms · modal/drawer 200–500ms · marketing/hero pode ser mais longo (0,5–0,6s).

**Componentes:**
- Botão: `:active { transform: scale(0.97) }`
- Nunca animar de `scale(0)`: começar de `scale(0.95)` + `opacity: 0`
- Popover escala a partir do gatilho; modal fica centralizado
- Transições CSS (interrompíveis) em vez de keyframes para UI
- Blur leve (`2px`) para disfarçar crossfade feio; nunca acima de 20px
- `@starting-style` para animar entrada sem JS
- `clip-path: inset()` para revelações (texto, imagem, cortina)

**Coreografia:**
- Uma entrada por container (painel entra → conteúdo já está lá)
- Stagger uniforme é proibido: variar por importância (título desloca mais, apoio menos, decoração só faz fade)
- Hero de marketing: passos de 100–150ms com entradas de 0,5–0,6s
- Saídas: simultâneas, mais curtas, sem stagger reverso

**Performance:**
- Animar só `transform` e `opacity` por padrão
- Nunca `transition: all`
- Mouse: interpolar com spring/lerp, nunca ligar posição direto (fica artificial)
- Sempre respeitar `prefers-reduced-motion`

---

## 3. DESIGN.md: estrutura padrão (getdesign.md / formato Google Stitch)

Front matter YAML com tokens: `colors`, `typography`, `rounded`, `spacing`, `components`.
Seções: Overview · Colors · Typography · Layout · Elevation & Depth · Shapes · Components · Do's and Don'ts · Responsive · Iteration Guide · Known Gaps.
**Lacuna conhecida:** quase nenhum DESIGN.md traz motion. Nós completamos com a seção 2.

**Todo site nosso começa com um DESIGN.md do cliente**, nesse formato, mais uma seção `Motion`.

### Referências por nicho (todas em `design-md/<nome>/DESIGN.md`)
| Nicho do cliente | Referências |
|---|---|
| Restaurante, café, padaria | starbucks, airbnb |
| Clínica, saúde, bem-estar, estética | oura, anthropic (creme quente + serifa) |
| Salão, barbearia, moda, beleza premium | ysl (Saint Laurent), oura |
| Academia, esporte, crossfit | nike, uber |
| Imobiliária, arquitetura, construtora | mckinsey, airbnb, tesla |
| Luxo, carros, joalheria | bugatti, ferrari, lamborghini, bmw, apple |
| Minimalista / tech | vercel, linear, notion, apple |
| Editorial / revista | wired, the verge, sanity |

---

## 4. Banco de componentes 21st.dev (padrões para recriar em HTML/CSS/JS puro)

Os componentes são React; quando o site for HTML/CSS/JS puro, recriamos o efeito em vanilla.

**Heroes:** Scroll media expansion hero (@arunachalam/scroll-expansion-hero) · Container Scroll Animation (@manuarora700) · Spline Scene 3D (@serafimcloud/splite) · Scroll Morph Hero (@prashantsom75) · Orbit Hero (@floodesign/orbit-cards-hero)

**Fundos:** Aurora (@kevingirelli) · Aurora Bubbles · Dot Grid / Dot Pattern / Dot Matrix · Sonar Grid · Kinetic Grid (@satoriui) · Vignette Grid · Beams Background e Ink Background (Kokonut UI) · Fluid Field e Recursive Erosion (@mengto) · Luminous Topography · Topography e Glyph (@skyleen77) · Floating Paths (@bundui) · Background Boxes · Pixel Stars · Grainy Mesh Gradient (Meridian Mist) · Light Leak Shader (Velvet Haze) · Gradient Wave e Radial Lines (@designali-in) · Animated Gradient

**Scroll:** Parallax Scrolling (@osmosupply) · Container Scroll · Scroll expansion

**Cards / mouse:** Spotlight Card (@jahed) · Glassmorphism Folder Cards (@kedhareswer) · Liquid Glass Button (@designali-in)

**Galerias:** Infinite Gallery · Smear Carousel · Long Exposure Carousel (@reacthive)

**Processo / tempo:** Radial Orbital Timeline (@jatin-yadav05) · Process Stepper (@floodesign)

**Rodapé:** Motion Footer (@jahed) · **Números:** KPI Card

Categorias a explorar no 21st quando precisar: `/community/components/s/{text,marquee,testimonials,pricing-section,cta,navigation-menu,footer,gallery,cursor}` e `/community/shaders`.

---

## 5. Nossa receita de site imersivo para negócio local

**Stack padrão (HTML/CSS/JS, sem build):** GSAP + ScrollTrigger (scroll), Lenis (rolagem suave), SplitType ou split próprio (texto), Three.js só quando o hero pedir 3D. Tudo via CDN.

**Estrutura de página que converte (negócio local):**
1. **Hero** com promessa clara + CTA de WhatsApp acima da dobra (entrada coreografada)
2. **Prova rápida**: nota no Google, anos de casa, clientes atendidos (contadores animados)
3. **Serviços/cardápio** em cards com spotlight no mouse
4. **Diferencial** em seção de scroll fixo (pin) contando uma história curta
5. **Galeria** (antes/depois, ambiente, pratos) com parallax ou carrossel
6. **Depoimentos** reais (marquee lento ou cards)
7. **Localização + horário** (mapa, botão "Como chegar")
8. **CTA final** + rodapé; botão flutuante de WhatsApp em todo o site

**Copy:** título fala do resultado do cliente, não do negócio; subtítulo responde "por que você"; CTA com verbo + benefício ("Agendar meu horário", "Ver o cardápio"); prova social perto de cada CTA; bairro/cidade no texto (SEO local).

**Checklist de entrega:** `prefers-reduced-motion` · só transform/opacity · nada de `transition: all` · mobile testado (100dvh, toque, sem hover preso) · sem layout shift (dimensões em imagens, fontes com `font-display`) · LCP rápido (hero sem esperar JS para aparecer) · SEO local (title, meta, schema `LocalBusiness`) · acessibilidade (contraste, foco visível, alt).
