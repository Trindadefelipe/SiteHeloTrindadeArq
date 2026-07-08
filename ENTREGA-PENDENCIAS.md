# Entrega — Pendências a preencher (`[PREENCHER]`)

Lista final do que falta confirmar/inserir antes de publicar. Blocos ainda
pendentes ficam **ocultos automaticamente** no site (não aparecem quebrados).
Quase tudo está no arquivo único **`src/config/site.ts`**.

Depois de preencher, rode `npm run build` e republique (ver
[DEPLOY-HOSTINGER.md](DEPLOY-HOSTINGER.md)).

---

## 1. Contato — `src/config/site.ts › contato`
| Campo | O que inserir | Efeito no site |
|---|---|---|
| `telefone` | Telefone de contato, ex.: `(43) 99999-9999` | Exibe telefone na página Contato |
| `email` | E-mail, ex.: `contato@helotrindadearq.com.br` | Exibe e-mail e link de envio |
| `whatsapp` | Número com DDI+DDD só dígitos, ex.: `5543999999999` | Ativa o botão de WhatsApp |
| `mapsUrl` | Link "Como Chegar" do Google Maps | Ativa o botão "Como Chegar" |
| `mapsEmbed` | *(opcional)* URL de embed do mapa (iframe) | Mostra o mapa embutido |
| `endereco` | Confirmar endereço atual (hoje: Av. Ayrton Senna da Silva, 1055 — Sala 1502, Londrina/PR) | Endereço exibido |

## 2. Formulário de contato — `src/config/site.ts › formulario`
| Campo | O que inserir |
|---|---|
| `endpoint` | Endpoint do **Formspree** ou **Web3Forms**, ex.: `https://formspree.io/f/xxxx`. Enquanto vazio, o formulário fica desativado (sem back-end no plano estático). |

## 3. Rodapé — `src/config/site.ts › footer`
| Campo | O que inserir |
|---|---|
| `creditoDesenvolvimento` | Crédito de quem desenvolveu, ex.: `Desenvolvido por ...` |

## 4. Página Sobre — `src/config/site.ts › sobre.quemSomos`
| Item | O que inserir |
|---|---|
| **Visão** | Texto da "Visão" da marca (há uma sugestão no próprio campo). Enquanto `[PREENCHER]`, o bloco "Visão" não aparece. |

## 5. Fotos da equipe — `src/data/equipe.ts` + `public/images/equipe/`
| Pessoa | O que inserir |
|---|---|
| **Helo Trindade** | Retrato vertical (substitui o placeholder de marca) |
| **Victor** | Foto |
| **Equipe técnica** | Foto |

Coloque os arquivos em `public/images/equipe/` e aponte o caminho em
`src/data/equipe.ts` (campo `foto`).

## 6. Domínio — `src/config/site.ts › url`
Confirmar o domínio final (hoje: `https://helotrindadearq.com.br`). Ele alimenta
**sitemap, robots e as tags de compartilhamento (OpenGraph)** — precisa estar
correto **antes do `npm run build`**.

## 7. Política de Privacidade
A página `/privacidade` está com um texto provisório ("será publicado em breve").
Fornecer o texto final da política (LGPD) para substituir.

---

## Opcionais (melhorias, não bloqueiam o lançamento)

- **Instagram (grade da Home):** hoje cada miniatura leva ao perfil geral. Se
  quiser, informe o link de cada post para apontar tile a tile
  (`src/config/site.ts › instagramTiles`). As miniaturas também podem ser trocadas
  pelos projetos novos.
- **Capas dos projetos novos:** em 11 dos 12 projetos da entrega, a capa ficou a
  1ª foto. Revise no navegador e troque o que quiser (capa = `1.jpg`, destaque de
  topo = `2.jpg` em `public/images/projetos/<slug>/`).
- **Ficha técnica dos projetos:** localização / metragem / ano estão vazios. Se o
  cliente fornecer, dá para preencher por projeto em `src/data/projetos.ts`.
- **Imagem de compartilhamento (`public/og-image.jpg`):** gerada a partir de uma
  foto do hero com o wordmark. Pode ser trocada por outra foto se preferir.
- **Redes sociais:** só o Instagram está confirmado. Adicionar outras **apenas se
  existirem** (`src/config/site.ts › redes`).

---

### Atalho
Procure por `PREENCHER` no projeto (busca global do editor) para achar todos os
pontos pendentes rapidamente.
