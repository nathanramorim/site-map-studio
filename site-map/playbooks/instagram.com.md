# instagram.com

Atualizado em: 2026 12 06

Vale para o Instagram na web, com a conta já logada. Troque `<perfil>` pelo nome de usuário.

## Rotas que funcionam

| Para quê | Caminho |
|---|---|
| Perfil | /`<perfil>`/ |
| Explorar | /explore/ |
| Reels | /reels/ |
| Mensagens | /direct/inbox/ |
| Meta Verified | /accounts/meta_verified/ |

O perfil da conta logada aparece em `__siteMap.routes(0)`. Não chute o nome de usuário de uma marca: ache o link no site dela (`__siteMap.social(0)`) ou pergunte.

## Onde fica cada função

| Função | Como chegar | Rótulo para `find` |
|---|---|---|
| Números do perfil | `__siteMap.content()` na página do perfil | linha `numeros` |
| Destaques (stories fixos) | aparecem em `chamadas` no resumo | nome de cada destaque |
| Link da bio | aparece em `chamadas` | domínio do link |
| Últimos posts | `__siteMap.posts(0)` | tipo e legenda vêm do texto alternativo |
| Editar perfil | botão no topo do perfil | "Editar perfil" |

## Armadilhas

- Endereço errado mostra "Esta página não está disponível". Use as rotas acima ou as da página.
- A grade carrega aos poucos: role e chame `content()` de novo para trazer mais posts.
- O número de seguidores pode aparecer com ponto (3.164) no texto e com vírgula (3,164) na descrição da página. É o mesmo número.
- Navegar pela barra de endereço recarrega tudo. Use `__siteMap.open("/explore/")` para não perder o mapa.

## Passos que deram certo

1. Abrir o Instagram, enviar o script e ler `routes(0)` para achar o perfil logado.
2. `open("/<perfil>/")`, esperar, `content()` e `posts(0)`.
