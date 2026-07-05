# Plano de Desenvolvimento — Site Helo Trindade Arquitetura

**Stack:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4
**Referência de estrutura/UX (não de copy nem de cor):** dudiduarte.com.br
**Deploy:** Hostinger (hospedagem compartilhada) via **export estático** (`output: 'export'` → `/out`)
**Marca:** paleta Algodão/Café/Fendi/Marrom · fonte Zalando Sans SemiExpanded · slogan "Arquitetura com alma."

> **Fluxo obrigatório por fase:** implementar → code review → testes com evidência → corrigir → commit → reportar e **aguardar OK** antes da próxima fase. Uma fase por vez.

---

## Fase 0 — Investigação e plano ✅
- [x] Mapa do repositório, inventário de assets, reestudo da referência
- [x] Recomendação (refatorar + Hostinger estático) e plano aprovados
- [x] Conteúdo real extraído do manual de marca (visual_HeloTrindade)

## Fase 1 — Config central + Design System 🔧 (em andamento)
- [x] Fonte real da marca (Zalando Sans SemiExpanded) auto-hospedada
- [x] Paleta oficial + tokens semânticos em `globals.css`
- [x] `src/config/site.ts` — fonte única de contatos, redes, textos, Instagram
- [x] Correção de fatos inventados → dados reais + `[PREENCHER]`
- [x] Base de animação: `Reveal` (IntersectionObserver + prefers-reduced-motion)
- [x] `next.config.ts` para export estático; `visual_HeloTrindade` no .gitignore

## Fase 2 — Componentes compartilhados
- [ ] Header e Footer alinhados à marca, lendo `site.nav`
- [ ] Seção Instagram (grade estática, ícone de play, links por-tile) + banner de cookies

## Fase 3 — Home
- [ ] Aplicar paleta/tipografia e animações scroll-reveal (slide lateral + stagger)
- [ ] Hero, 3 pilares, Projetos Recentes, teaser Sobre, Instagram

## Fase 4 — Demais páginas
- [ ] Sobre (bio, Missão/Visão/Valores, galeria de eventos)
- [ ] Equipe (Helo, Victor, equipe técnica)
- [ ] Portfólio com filtros por categoria
- [ ] Contato (telefone/WhatsApp/e-mail, formulário via Formspree, mapa)

## Fase 5 — Página de projeto individual
- [ ] Breadcrumb completo, galeria masonry + lightbox, "Confira Também"

## Fase 6 — Copywriting (PT-BR, original)
- [ ] Passe de copy em todo o site, ancorado no manual de marca

## Fase 7 — Responsividade, animações e polimento
- [ ] Mobile/tablet/desktop, micro-interações, revisão visual

## Fase 8 — SEO, guia de deploy Hostinger e lista de `[PREENCHER]`
- [ ] Metadata/OpenGraph, sitemap, robots, favicon
- [ ] Passo a passo Hostinger (domínio, upload, DNS, SSL) + checklist final

---

*Plano anterior mirava Vercel + API routes; substituído por Hostinger estático a pedido do cliente.*
