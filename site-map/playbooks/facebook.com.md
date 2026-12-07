# facebook.com (Páginas)

Atualizado em: 2026 12 06

Vale para a visão de administrador de uma Página. Troque `<pagina>` pelo nome de usuário da Página.

## Rotas que funcionam

| Para quê | Caminho |
|---|---|
| Página | /`<pagina>` |
| Sobre: apresentação e bio | /`<pagina>`/directory_intro |
| Sobre: categoria | /`<pagina>`/directory_category |
| Sobre: detalhes e endereço | /`<pagina>`/directory_basic_info |
| Sobre: contato (telefone, email, WhatsApp) | /`<pagina>`/directory_contact_info |
| Sobre: links | /`<pagina>`/directory_links |
| Sobre: nomes | /`<pagina>`/directory_names |
| Sobre: jurídico e privacidade | /`<pagina>`/directory_privacy_and_legal_info |
| Sobre: dados pessoais | /`<pagina>`/directory_personal_details |
| Sobre: serviços | /`<pagina>`/directory_specialties |

Não existem: `directory_details`, `directory_locations`. Endereço fica em `directory_basic_info`.

## Onde fica cada função

| Função | Como chegar | Rótulo para `find` |
|---|---|---|
| Trocar capa | upload direto no campo de arquivo da capa, depois "Salvar alterações" | file input em "Editar foto da capa" |
| Trocar foto de perfil | "Ações da foto do perfil" > "Escolher foto do perfil" > campo de arquivo ao lado de "Carregar foto" > "Salvar" | "Ações da foto do perfil" |
| Editar bio | directory_intro > "Editar bio" > campo "Apresente-se" > "Salvar" (máx. 255 caracteres) | "Editar bio" |
| Categoria | directory_category > "Editar categorias" > busca > escolher sugestão > "Salvar" (até 3, a primeira aparece no topo) | "Editar categorias" |
| Telefone | directory_contact_info > "Telefone" > trocar país para BR+55 > número > "Salvar" | "Pesquisar códigos de países" |
| WhatsApp | directory_contact_info > "WhatsApp" abre configurações e envia código de confirmação | "WhatsApp" |

## Armadilhas

- Nunca clique no campo de arquivo: abre o seletor do sistema. Use upload pela referência do campo oculto.
- Categoria: a busca só aceita nomes do catálogo do Facebook. Termos longos não acham nada; use palavras curtas ("Consultor", "Software", "Educa").
- Endereço: escolher só a cidade nas sugestões não habilita o "Salvar". O mapa precisa sair da cidade antiga; parece exigir endereço completo ou mover o pino.
- WhatsApp exige código enviado ao número: passo do dono da Página.
- O código de país do telefone vem como US+1. Troque antes de digitar.
- Sair de um formulário com alteração não salva dispara o diálogo "Sair do site?". Salve ou cancele antes de navegar.
- Links da Página carregam parâmetros na URL; a ferramenta pode bloquear o retorno. O script já corta os parâmetros.

## Passos que deram certo

1. Gerar capa 1640x624 e perfil 1024x1024 em PNG.
2. Upload da capa pelo campo oculto, conferir prévia, "Salvar alterações".
3. Perfil pelo menu da foto, "Salvar".
4. Bio, categoria e contato pelas rotas acima.
