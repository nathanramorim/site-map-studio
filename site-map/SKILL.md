---
name: site-map
description: Use sempre que for navegar ou agir em qualquer site pelo navegador (Claude in Chrome ou navegador embutido) e sempre que for analisar uma página (Instagram, Facebook, LinkedIn, site, landing page) para marketing, SEO, autoridade ou engajamento. Gera um mapa enxuto da página e usa roteiros por site para não se perder.
---

# site-map

Mapa rápido de qualquer página para navegar sem tentativa e erro, e para juntar insumo de análise.

Tudo roda com a ferramenta de JavaScript do navegador que estiver disponível (`javascript_tool` no Chrome ou no navegador embutido). Nada é instalado no site.

## Fluxo de navegação

1. **Roteiro primeiro.** Antes de clicar em um site, veja se existe `playbooks/<dominio>.md` nesta skill (ex.: `playbooks/facebook.com.md`). Se existir, leia: ele diz as rotas que funcionam, onde fica cada função e as armadilhas.
2. **Mapa da página.** Assim que a página carregar, leia `scripts/map.js` e envie o arquivo inteiro para a ferramenta de JavaScript. O retorno é um resumo curto: título, seções, quantos elementos e rotas existem.
3. **Ache antes de olhar.** Para encontrar algo, chame `__siteMap.find("termo")` antes de tirar screenshot. Cada linha vem como `indice|papel|rotulo|seletor|flags`.
   - Para clicar, use o rótulo na ferramenta `find` do navegador e clique pela referência dela.
   - Ou chame `__siteMap.locate(i)`: rola até o elemento e devolve o centro em pixels da janela. Converta para o quadro do último screenshot se ele vier em escala.
   - Flags: `off` desabilitado, `fora` fora da tela, `oculto` campo de arquivo escondido (use upload pela referência, nunca clique nele).
4. **Rotas reais, sem chute.** Antes de digitar uma URL, consulte `__siteMap.routes(0)`. Só navegue para caminhos que aparecem ali ou no roteiro.
5. **Mude de tela sem perder o mapa.** Para ir a uma rota interna, prefira `__siteMap.open("/rota/")`: ele clica no link da própria página. Em sites de página única (Instagram, Facebook, LinkedIn, GitHub) a página não recarrega, o mapa continua vivo e você economiza o reenvio do script. Navegar pela barra de endereço recarrega a página e apaga o mapa.
6. **Atualize depois de mudar a tela.** Depois de `open`, de abrir um modal ou trocar de aba, espere carregar e chame `__siteMap.refresh()`. Se `typeof window.__siteMap` der `undefined`, a página recarregou: envie o script de novo.
7. **Lista completa só se precisar.** `__siteMap.page(n)` percorre todos os elementos em blocos pequenos. Prefira `find`.

## Fluxo de análise de página

A skill só junta o insumo. A análise e as recomendações são suas.

1. Abra a página, envie `scripts/map.js` e chame `__siteMap.content()`.
2. Role a página duas ou três vezes para carregar mais conteúdo e chame `__siteMap.content()` de novo.
3. Colete as partes que a análise pedir:
   - `__siteMap.outline(n)`: títulos h1 a h3 em ordem.
   - `__siteMap.posts(n)`: posts visíveis. Vem de duas fontes: artigos (Facebook, LinkedIn, blogs) com data, trecho e números, e cartões de mídia (grade do Instagram, vídeos) com tipo (post, reel, vídeo) e o texto alternativo, que costuma trazer data e legenda.
   - `__siteMap.text(n)`: blocos de texto da página.
   - `__siteMap.social(n)`: links para redes sociais e WhatsApp.
4. Tire um screenshot da primeira dobra: a primeira impressão conta na análise.
5. Monte o insumo com o checklist abaixo e só então analise.

### Checklist de insumo

| Bloco | O que trazer |
|---|---|
| Identidade | nome, bio ou descrição, categoria, foto, capa, link na bio |
| Prova social | seguidores, curtidas, avaliações, visualizações |
| Conteúdo | últimos posts: data, formato (foto, vídeo, carrossel, reel), tema, texto, interações |
| Ritmo | frequência de postagem e intervalo entre posts |
| Chamadas | botões e chamadas para ação, contato, WhatsApp, links |
| SEO técnico | título, descrição, og:image, canonical, idioma, imagens sem alt, dados estruturados |
| Coerência | a página bate com o site e as outras redes? Mesmo nome, mesma proposta, mesmo visual |

Se um bloco não aparecer na página, registre "não visível". Nunca invente número.

## Roteiros por site

Ao terminar uma tarefa em um site sem roteiro, ou ao descobrir uma armadilha nova, escreva o roteiro no formato de `playbooks/_modelo.md`. Os arquivos desta skill podem ser só leitura: grave o roteiro na pasta de trabalho, mostre ao usuário e ofereça incluir no repositório da skill.

Um roteiro nunca leva dados pessoais, IDs de conta, tokens nem trechos de URL com parâmetros.

## Limites

- O retorno da ferramenta de JavaScript costuma ser cortado perto de 1000 caracteres. Por isso tudo vem em blocos com `[n/total]`.
- Sites que redesenham a tela a cada clique (Facebook, Instagram) invalidam o mapa: rode `refresh()` sempre que algo mudar.
- Se a ferramenta bloquear o retorno por conter dados de cookie ou query string, chame partes menores (`find`, `page`) em vez da lista inteira.
- O mapa não substitui as regras de segurança: senhas, códigos e pagamentos continuam com o usuário.
