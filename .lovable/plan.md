# 7ª Roda de Conversa — Transações e oportunidades tributárias

## Dados do evento (tirados dos convites)
- 7ª Roda de Conversa SMR · quinta, 05/11/2026 · 16h · online e gratuito
- Título: "Transações e oportunidades tributárias"
- Linha de apoio: "Fique de olho nas transações e abertura de empresas no exterior. O que observar, quais os riscos e como agir com mais segurança?"
- Convidada: Dra. Daniela Marinho, da Marinho Advogados Associados. Uso o mini currículo que já está no site (das 1ª e 3ª edições), sem inventar nada novo. Se o livro "O ABC da Reforma Tributária para o Cidadão" for dela, posso incluir também; só adiciono se você confirmar.

## O que muda
1. **Página nova da 7ª edição**, no mesmo padrão premium da página do Dr. Giuliano (fontes Syne + Plus Jakarta Sans, só azul e branco, mobile first):
   - **Abertura:** fundo azul com ondas e curvas em transparência, os pontinhos e o globo com linhas de conexão inspirados nos convites, e "tributárias" em gradiente azul animado. No celular a ordem fica: título, subtítulo, foto da Dra. Daniela, botão "Garantir minha vaga gratuita", depois data, horário, "online" e o contador.
   - **Foto:** só a Dra. Daniela, recortada da foto de blazer azul que você mandou (a Sueli não aparece na abertura, como você já pediu antes).
   - **Seções curtas** baseadas nos convites: "O que observar" (estrutura tributária, obrigações legais e fiscais, custos, riscos e oportunidades reais), a faixa "Entenda os riscos. Identifique oportunidades. Tome decisões com mais segurança." e o fecho "Uma boa decisão começa com informação e estratégia."
   - Bloco da convidada, formulário de inscrição (o mesmo de sempre, que salva no banco) e perguntas frequentes (gratuito, online, como recebo o link, terá gravação).
2. **Página principal da Roda** passa a destacar a 7ª edição.
3. **6ª edição (Dr. Giuliano)** vai para as edições passadas como "Encontro realizado · Gravação em preparação". Quando você mandar o link do YouTube, coloco o vídeo.
4. **Prévia no WhatsApp:** arte própria (Dra. Daniela + título + "05/11 · quinta · 16h · Online e gratuito"), com título e descrição próprios para a página da Roda e a da 7ª edição.
5. **Depois do evento:** a partir de 06/11 a página troca sozinha para "Encontro realizado · Gravação em preparação".

## Para revisar
O texto das seções e das perguntas frequentes é meu, a partir dos convites. Peça ao cliente para conferir antes de divulgar.

## Detalhes técnicos
- `edicoes.ts`: nova edição `transacoes-oportunidades-tributarias` (numero 7, `2026-11-05T16:00:00-03:00`, convidados `["daniela-marinho"]`); `RODA_EVENTO_FIM_ISO = 2026-11-06T00:00:00-03:00`; `edicaoAtualSlug` atualizado; 6ª edição com status realizado, sem youtubeId. Daniela recebe a nova edição em `edicoes`.
- Novos `TransacoesHero` + `TransacoesConteudo` (padrão `EscalaPraticaHero`), estilos `.transacoes-*` dentro do escopo `.roda-legado-page`; CTAs com `data-hero-action`; `RodaLayout`, `RodaMobileCTA`, `FormularioProvider`, `EdicaoCard` reconhecem o novo slug.
- Recorte da foto com fundo transparente via edição de imagem; globo/ondas em CSS/SVG leve, com `prefers-reduced-motion`.
- HTML estático `roda-de-conversa/transacoes-oportunidades-tributarias/index.html` + atualizar `roda-de-conversa/index.html`, entrada no `vite.config.ts`, arte `public/og/roda-transacoes-tributarias.jpg` (1200×630).
- Atualizar `src/test/roda-event-state.test.ts` (antes/depois de 06/11), `AGENTS.md`, `roadmap.md`; validar no Playwright em 320, 393 e 1280 px.
