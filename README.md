# site-map-studio

Skill para o Claude navegar em qualquer site sem se perder e juntar insumo para analisar páginas.

Quando o Claude abre um site pelo navegador, ele costuma gastar tempo tirando screenshot, chutando URL e procurando botão. Esta skill dá a ele um mapa da página e um roteiro por site antes do primeiro clique.

```mermaid
flowchart LR
  A[Pedido de navegação] --> B{Existe roteiro<br/>do site?}
  B -- sim --> C[Lê o roteiro]
  B -- não --> D[Abre a página]
  C --> D
  D --> E[Roda map.js]
  E --> F[find, routes, locate]
  F --> G[Clica no lugar certo]
  G --> H{Tela mudou?}
  H -- sim --> E
  H -- não --> I[Tarefa feita]
  I --> J[Grava roteiro novo]
```

## O que tem dentro

| Arquivo | Para que serve |
|---|---|
| `site-map/SKILL.md` | Instruções que o Claude segue |
| `site-map/scripts/map.js` | Script que gera o mapa da página |
| `site-map/playbooks/` | Roteiros por site (rotas, onde fica cada coisa, armadilhas) |

## Dois modos

**Navegação.** O script lista só o que dá para clicar ou preencher, com rótulo e um seletor estável (id, aria label, data testid, link). Nada de XPath gigante da página inteira: ele quebra a cada clique e não cabe no contexto.

```
__siteMap.find("editar")
28|button|Editar foto da capa|div[aria-label="Editar foto da capa"]
33|link|Editar perfil|a[aria-label="Editar perfil"]
```

**Análise.** Junta o insumo para o Claude avaliar uma página de Instagram, Facebook, LinkedIn ou um site: identidade, números visíveis, posts, chamadas para ação, links, SEO técnico. A análise fica com o Claude; o script só coleta.

```
__siteMap.content()
numeros: 132 seguidores ; 0 avaliações
chamadas: Painel de negócios ; Anunciar ; Fotos
imagens: 38 (sem alt: 37)
```

## Comandos

| Comando | Retorno |
|---|---|
| `__siteMap.find("texto")` | elementos com esse texto |
| `__siteMap.routes(n)` | caminhos internos que existem na página |
| `__siteMap.locate(i)` | rola até o elemento e dá a posição |
| `__siteMap.page(n)` | lista completa em blocos |
| `__siteMap.refresh()` | refaz o mapa depois que a tela muda |
| `__siteMap.content()` | resumo para análise |
| `__siteMap.outline(n)` `.posts(n)` `.text(n)` `.social(n)` | partes do conteúdo |

Tudo vem em blocos pequenos, porque as ferramentas de navegador cortam o retorno perto de 1000 caracteres.

## Instalar

**claude.ai e app Claude:** baixe `site-map.skill` na página de releases e adicione em Configurações > Skills.

**Claude Code:**

```bash
git clone https://github.com/nathanramorim/site-map-studio
cp -r site-map-studio/site-map ~/.claude/skills/
```

Funciona com Claude in Chrome e com o navegador embutido do app Claude.

## Segurança e dados

- Roda só na aba que o Claude já está usando, com a mesma permissão que você deu ao navegador.
- Não envia nada para fora: o mapa fica na página e volta só para o Claude.
- Corta parâmetros de URL (onde costumam ficar tokens).
- Roteiros não guardam IDs, contas nem dados pessoais.
- Senhas, códigos e pagamentos continuam sempre com você.

## Contribuir com roteiros

Copie `site-map/playbooks/_modelo.md`, preencha para o site e abra um pull request. O nome do arquivo é o domínio: `instagram.com.md`, `linkedin.com.md`.

## Licença

MIT
