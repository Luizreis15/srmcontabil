# 9ª Roda de Conversa — "Tenho imóveis alugados!"

## O que será criado
Página da 9ª edição, quinta-feira **03/12/2026 às 16h, online e gratuita**, com **Dr. Leandro Jesuino** (convidado) e **Sueli Rocha** (anfitriã, SMR) juntos na abertura. Passa a ser o destaque da página principal da Roda de Conversa. A 8ª edição (Holdings e aluguel, 19/11) vira card concluído no acervo com "Gravação em preparação" até chegar o link do YouTube.

## Abertura (hero)
- Inspirada na página da 4ª edição do Dr. Leandro e no convite enviado: fundo claro azul-gelo com ondas azuis na base, recortes diagonais, brilho suave e entrada animada dos elementos.
- Celular, nesta ordem: selo "9ª Roda de Conversa SMR" → título "Tenho imóveis alugados!" → subtítulo em destaque "O que preciso saber e fazer em 2027?" → frase curta do convite → foto dos dois juntos com a faixa "Com Dr. Leandro Jesuino" → botão "Garantir minha vaga gratuita" → data, horário, online e contador.
- Computador: texto à esquerda, os dois à direita, ondas atravessando a base.
- Foto: recorte limpo dos dois a partir do convite (sem textos, sem alterar rostos), usado como imagem própria — o convite inteiro não entra na página.
- Movimento discreto (ondas e brilho), desligado para quem prefere menos movimento.

## Conteúdo abaixo
- "Para quem é": quem tem imóveis alugados (pessoa física ou empresa).
- "O que vamos conversar": impactos da Reforma Tributária nos aluguéis, cuidados necessários e como preparar o patrimônio para as novas regras — apenas o que o convite diz.
- Perfil do Dr. Leandro (dados já usados na 4ª edição) e da Sueli como anfitriã.
- Formulário de inscrição (o mesmo já usado, com sucesso, agenda e WhatsApp).
- **FAQ** (6–7 perguntas): é gratuito? onde assisto? preciso ter empresa? vale para quem tem um só imóvel? terá gravação? posso enviar perguntas? posso convidar alguém? — respostas gerais, sem conteúdo jurídico inventado.
- Chamada "Compartilhe com quem também possui imóveis alugados", com botão de WhatsApp.

## Compartilhamento
Página própria com título, descrição e arte de prévia (1200×630) do evento, para o WhatsApp mostrar a miniatura correta — sem logo do Lovable.

## Depois do evento
A partir de 04/12, mostra automaticamente "Encontro realizado · Gravação em preparação".

## Detalhes técnicos
- Nova edição `imoveis-alugados-2027` em `edicoes.ts` (numero 9, `dataISO 2026-12-03T16:00:00-03:00`, convidados leandro-jesuino + anfitriã); `RODA_EVENTO_FIM_ISO = 2026-12-04T00:00:00-03:00`; `edicaoAtualSlug` atualizado; 8ª marcada como realizada.
- Novos `AlugueisHero.tsx` + `AlugueisConteudo.tsx`, reusando os tokens escopados azul/branco (Syne + Plus Jakarta Sans), `data-hero-action` para o botão fixo do celular, FAQ com accordion.
- Recorte da dupla via edição de imagem; arquivo estático `roda-de-conversa/imoveis-alugados-2027/index.html` + entrada no `vite.config.ts` + `public/og/roda-imoveis-alugados.jpg`; atualizar `roda-de-conversa/index.html`.
- Atualizar teste de estado do evento (antes/depois de 04/12) e validar no Playwright em 320, 393 e 1280 px.
