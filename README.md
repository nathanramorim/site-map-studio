<p align="center">
  <img src="docs/banner.svg" alt="site-map-studio: Mapa da página antes do primeiro clique." width="100%">
</p>

<p align="center">
  <a href="https://github.com/nathanramorim/site-map-studio/tags"><img alt="versão" src="https://img.shields.io/github/v/tag/nathanramorim/site-map-studio?label=vers%C3%A3o&color=4f8ef7&labelColor=0d0f14"></a>
  <img alt="licença" src="https://img.shields.io/badge/licen%C3%A7a-MIT-4f8ef7?labelColor=0d0f14">
  <img alt="Claude" src="https://img.shields.io/badge/Claude-skill-4f8ef7?labelColor=0d0f14">
  <img alt="Claude in Chrome" src="https://img.shields.io/badge/Claude%20in%20Chrome-testado-3ecf8e?labelColor=0d0f14">
  <img alt="sem dependências" src="https://img.shields.io/badge/depend%C3%AAncias-nenhuma-4f8ef7?labelColor=0d0f14">
</p>

<h3 align="center">Mapa da página antes do primeiro clique.<br>E insumo pronto para analisar Instagram, Facebook e sites.</h3>

---

## O que é

Quando você pede para o Claude fazer algo num site ("troca a capa da minha página", "vê como está meu Instagram"), ele abre o navegador e começa a explorar: tira foto da tela, procura o botão, tenta um endereço que não existe, volta, tenta de novo. Funciona, mas demora.

O **site-map-studio** é uma skill que dá ao Claude um **mapa da página** logo que ela abre. Em vez de procurar no escuro, ele já sabe:

- **onde está cada botão e campo**, com o nome que aparece na tela;
- **quais endereços existem de verdade** dentro do site, sem chute;
- **o que já se sabe daquele site**, num roteiro com caminhos e armadilhas.

E serve também para **análise de página**: o mesmo mapa junta números, posts, chamadas e dados de SEO para o Claude avaliar um perfil ou um site e sugerir melhorias de autoridade e engajamento.

## Por que usar

| | |
|---|---|
| 🧭 **Menos tentativa e erro** | O Claude acha o botão pelo nome antes de tirar foto da tela. |
| 🚫 **Sem endereço inventado** | Só navega para caminhos que aparecem na página ou no roteiro do site. |
| ⚡ **Mais rápido** | Muda de tela sem recarregar e sem perder o mapa. |
| 📊 **Pronto para marketing** | Junta seguidores, posts com legenda, chamadas, links e SEO em poucas chamadas. |
| 🧠 **Aprende com o uso** | Cada site visitado pode virar um roteiro para a próxima vez. |
| 🛡️ **Seguro** | Roda só na aba aberta, não envia nada para fora e corta tokens das URLs. |

## Como funciona

```mermaid
flowchart LR
  A[Você pede] --> B{Tem roteiro<br/>do site?}
  B -- sim --> C[Lê o roteiro]
  B -- não --> D[Abre a página]
  C --> D
  D --> E[Monta o mapa]
  E --> F[Acha pelo nome]
  F --> G[Clica no lugar certo]
  G --> H{Tela mudou?}
  H -- sim --> I[Atualiza o mapa]
  I --> F
  H -- não --> J[Pronto]
  J --> K[Guarda o roteiro]
```

## Exemplos

### 1. Navegar: achar o botão certo de primeira

Pedido: *"Abre minha página no Facebook e troca a capa."*

O Claude monta o mapa e procura por "editar":

```text
__siteMap.find("editar")

28|button|Editar foto da capa|div[aria-label="Editar foto da capa"]
33|link|Editar perfil|a[aria-label="Editar perfil"]
47|link|Editar Detalhes|a[aria-label="Editar Detalhes"]
50|link|Editar Links|a[aria-label="Editar Links"]|fora
```

Cinco botões certos, com o nome da tela, sem nenhuma foto. O roteiro do Facebook ainda avisa onde fica cada seção e quais endereços **não** existem.

### 2. Analisar um perfil do Instagram

Pedido: *"Analisa meu Instagram e me diz o que melhorar."*

Uma chamada já traz o resumo do perfil:

```text
__siteMap.content()

numeros: 126 posts ; 3.164 seguidores ; 1.565 seguindo
chamadas: Think's ; Cross 2.0 ; Bike ; Devocionais ; Travel ; busize.com.br ; Editar perfil
imagens: 21 (sem alt: 1)
```

E os últimos posts, com tipo e legenda:

```text
__siteMap.posts(0)

reel | Ja parou pra pensar nesse conceito? Ou ainda está explorando um caminho?
reel | Você deixa a IA construir e só descobre o erro no final? Eu fazia assim...
post | Photo by Nathan Ramos Amorim on November 24, 2026. Pode ser um meme de texto.
```

Com isso o Claude avalia bio, destaques, link, ritmo de postagem, formatos e temas. A skill só junta os dados; a análise é do Claude.

<sub>Saídas reais do teste no perfil do autor, em 6 de dezembro de 2026.</sub>

### 3. Analisar uma página do Facebook ou um site

Pedido: *"Compara minha página do Facebook com meu site."*

```text
__siteMap.content()

numeros: 132 seguidores ; 0 avaliações
chamadas: Painel de negócios ; Anunciar ; Fotos ; Insights
imagens: 38 (sem alt: 37)
```

Mesmos blocos para qualquer site: título, descrição, imagens sem texto alternativo, dados estruturados, redes linkadas. O Claude usa um checklist de identidade, prova social, conteúdo, ritmo, chamadas, SEO e coerência entre as redes.

## Requisitos

Só o Claude com acesso a um navegador. Não instala programa nenhum.

| | O que precisa | Detalhe |
|---|---|---|
| **Onde roda** | Claude in Chrome (testado) e navegador embutido do app Claude (suportado, não testado) | Funciona onde a extensão do Chrome roda: macOS, Linux e Windows. O teste foi feito com o Claude in Chrome; em cada sistema, vale o suporte da própria extensão. |
| **Programas** | Nenhum | O script roda dentro da página aberta. Sem Python, sem Node, sem dependências. |
| **Downloads na primeira execução** | Nenhum | Não baixa modelo, pacote nem fonte. |
| **Contas e chaves** | A sua conta já logada no site, quando a página exigir | A skill não pede, não guarda e não digita senha. Login e códigos ficam com você. |
| **Máquina** | O navegador aberto durante a tarefa | Não precisa ficar ligado depois. |
| **Licenças e limites de uso** | Respeite os termos de cada site | Use em páginas suas ou em páginas públicas que você pode consultar. |
| **O que você fornece** | O pedido e, se quiser, a página a analisar | |

## Instalação

**No app Claude (claude.ai, desktop ou celular):** baixe [`site-map.skill`](site-map.skill) e adicione em **Configurações > Skills**.

**No Claude Code:**

```bash
git clone https://github.com/nathanramorim/site-map-studio
cp -r site-map-studio/site-map ~/.claude/skills/
```

Depois é só pedir para o Claude navegar ou analisar uma página. A skill entra sozinha.

## Como usar

Você não precisa chamar nada: peça em português e o Claude usa a skill. Os comandos abaixo são o que ele roda por baixo.

| Comando | O que traz |
|---|---|
| `find("texto")` | botões, links e campos com esse nome |
| `routes(0)` | endereços internos que existem na página |
| `open("/rota/")` | vai para a rota sem recarregar a página |
| `locate(i)` | rola até o elemento e dá a posição |
| `refresh()` | refaz o mapa depois que a tela muda |
| `content()` | resumo para análise |
| `outline(n)` `posts(n)` `text(n)` `social(n)` | títulos, posts, textos e redes |

Tudo vem em blocos pequenos, porque as ferramentas de navegador cortam respostas longas.

### Roteiros prontos

| Site | O que tem |
|---|---|
| [Facebook (Páginas)](site-map/playbooks/facebook.com.md) | rotas da seção Sobre, capa, foto, bio, categoria, contato e armadilhas |
| [Instagram](site-map/playbooks/instagram.com.md) | rotas, leitura de perfil e posts, armadilhas |

Quer adicionar um site? Copie [`_modelo.md`](site-map/playbooks/_modelo.md), preencha e abra um pull request.

## Segurança e privacidade

- Roda só na aba que o Claude já está usando, com a permissão que você deu ao navegador.
- Não envia nada para fora: o mapa fica na página e volta só para o Claude.
- Corta os parâmetros das URLs, onde costumam ficar tokens.
- Roteiros não guardam IDs, contas nem dados pessoais.
- Senhas, códigos de confirmação e pagamentos continuam sempre com você.

## Versões

| Versão | Novidades |
|---|---|
| 0.2.0 | `open()` para mudar de tela sem perder o mapa, posts do Instagram com legenda, roteiro do Instagram, resumo sem bloqueio da ferramenta. |
| 0.1.0 | Primeira versão: mapa da página, modo de análise e roteiro do Facebook Páginas. |

## Licença

[MIT](LICENSE)

---

<p align="center">
  <a href="https://www.linkedin.com/in/nathanramorim"><img src="docs/img/avatar.jpg" width="64" alt="Nathan Amorim"></a><br>
  <b>Feito por <a href="https://nathanramorim.github.io">Nathan Amorim</a></b><br>
  <sub>Arquiteto de Soluções e Tech Lead · parte da linha <b>studio</b>:
  <a href="https://github.com/nathanramorim/readme-studio">readme-studio</a> ·
  <a href="https://github.com/nathanramorim/diagram-studio">diagram-studio</a> ·
  <a href="https://github.com/nathanramorim/reel-studio">reel-studio</a></sub>
</p>
