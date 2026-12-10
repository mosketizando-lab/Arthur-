---
version: 1
name: Dr. Arthur Ravel — Harmonização Orofacial
description: Clínica de estética orofacial em Maceió. Branco clínico, verde-petróleo da assinatura, editorial e calmo.
colors:
  ink: "#1d423d"        # verde da logo (extraído do arquivo original)
  ink-2: "#2c5a53"      # hover / variação
  mint: "#e9f1ee"       # painéis tingidos (equivalente ao lilás da referência)
  mint-2: "#d5e5df"     # bordas e divisórias sobre mint
  paper: "#ffffff"
  paper-2: "#f6f8f7"
  text: "#13201d"
  muted: "#5d6d69"
  hairline: "#e2e9e6"
typography:
  display: { fontFamily: "Inter Tight", fontWeight: 500, letterSpacing: "-0.035em", lineHeight: 0.98 }
  accent:  { fontFamily: "Instrument Serif", fontStyle: italic }   # palavras emocionais
  body:    { fontFamily: "Inter Tight", fontWeight: 400, fontSize: 17px, lineHeight: 1.55 }
  label:   { fontFamily: "Inter Tight", fontWeight: 500, fontSize: 12px, letterSpacing: "0.12em", textTransform: uppercase }
rounded: { sm: 10px, md: 18px, lg: 28px, full: 999px }
spacing: { section: "clamp(96px, 14vw, 200px)", gutter: "clamp(20px, 4vw, 56px)" }
---

## Overview
Referência visual: landing de skincare em branco com retrato em fade, caixas de "scan" no rosto,
números na lateral, seção dividida com painel tingido e linha que desce com o scroll, e parágrafo
grande que acende palavra por palavra. Trocamos o lilás pelo verde da assinatura do Dr. Arthur.

## Do
- Branco domina; verde só em texto, linhas finas e um painel tingido por vez.
- Fotos reais de pacientes (autorizadas), sempre com legenda do procedimento.
- Itálico serifado apenas em 1 palavra por título.

## Don't
- Gradientes coloridos, sombras pesadas, mais de um CTA primário por bloco.
- Prometer resultado ("garantido", "sem dor"). Usar "natural", "planejado", "varia de pessoa para pessoa".

## Motion
- Curvas: `--ease-out: cubic-bezier(0.23,1,0.32,1)`, `--ease-in-out: cubic-bezier(0.77,0,0.175,1)`.
- Entrada do hero: título (lead, 0ms, 0,9s, blur 10px→0 + 24px), subtítulo (+140ms), CTAs (+220ms),
  retrato (fade + scale 1.06→1, 1,4s), caixas de análise (+700ms, intervalos 90/150/240ms).
- Scroll: parallax do retrato (yPercent 12), seção do método com imagem fixa e crossfade com blur,
  parágrafo com revelação por palavra (scrub), galeria horizontal fixa no desktop.
- Mouse: retrato e caixas em camadas com lerp (0,08), spotlight nos cards, cursor anel no desktop.
- Botões: `:active scale(.97)` 160ms. Só transform/opacity. `prefers-reduced-motion` desliga tudo.
