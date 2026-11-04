import { BarChart3, Coins, FileCheck2, Globe2, ShieldCheck, Target } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/roda/Reveal";
import { FormInscricao } from "@/components/roda/FormInscricao";
import { VideoEdicao } from "@/components/roda/VideoEdicao";
import { getEdicao } from "@/data/roda/edicoes";
import { getEspecialista } from "@/data/roda/especialistas";

export const TRANSACOES_SLUG = "transacoes-oportunidades-tributarias";

const avaliar = [
  { icon: Coins, titulo: "A estrutura tributária", texto: "Como a operação é organizada e tributada, aqui e lá fora." },
  { icon: FileCheck2, titulo: "Obrigações legais e fiscais", texto: "O que precisa ser declarado e cumprido em cada etapa." },
  { icon: BarChart3, titulo: "Custos, riscos e oportunidades", texto: "O que é real na conta, além da promessa de imposto menor." },
];

const pilares = [
  { icon: ShieldCheck, titulo: "Entenda os riscos" },
  { icon: Target, titulo: "Identifique oportunidades" },
  { icon: Globe2, titulo: "Decida com mais segurança" },
];

export function TransacoesConteudo({ encerrado }: { encerrado: boolean }) {
  const edicao = getEdicao(TRANSACOES_SLUG);
  const convidada = getEspecialista("daniela-marinho");
  if (!edicao) return null;

  return (
    <>
      <section className="escala-section bg-background">
        <div className="mx-auto max-w-6xl">
          <p className="escala-eyebrow">Abrir uma empresa no exterior vale a pena?</p>
          <h2 className="escala-h2">A resposta depende de muito mais do que um país com impostos menores.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {avaliar.map((c, i) => (
              <Reveal key={c.titulo} delay={i * 90}>
                <article className="escala-card roda-motion-card h-full">
                  <c.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 text-lg">{c.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.texto}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="escala-section escala-dark">
        <div className="mx-auto max-w-6xl">
          <p className="escala-eyebrow escala-eyebrow-light">O conhecimento de hoje</p>
          <h2 className="escala-h2">Pode transformar as decisões de amanhã.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {pilares.map((c, i) => (
              <Reveal key={c.titulo} delay={i * 90}>
                <article className="escala-glass flex h-full items-center gap-4">
                  <c.icon className="h-7 w-7 shrink-0" aria-hidden="true" />
                  <h3 className="text-lg">{c.titulo}</h3>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-lg font-semibold opacity-90">Uma boa decisão começa com informação e estratégia.</p>
        </div>
      </section>

      {convidada ? (
        <section className="escala-section bg-secondary">
          <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
            <div className="escala-guest-photo">
              <img src={convidada.foto ?? ""} alt={`Foto de ${convidada.nome}`} loading="lazy" />
            </div>
            <div>
              <p className="escala-eyebrow">Convidada</p>
              <h2 className="escala-h2">{convidada.nome}</h2>
              <p className="mt-2 text-sm font-semibold text-primary">{convidada.cargo} · {convidada.empresa}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{convidada.minicurriculo}</p>
              <ul className="mt-5 space-y-1.5 text-sm text-muted-foreground">
                {convidada.formacao.slice(1, 4).map((f) => <li key={f}>— {f}</li>)}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <section id="inscricao" className="escala-section escala-form-wrap scroll-mt-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="escala-eyebrow escala-eyebrow-light">{encerrado ? "Encontro realizado" : "Inscrições abertas"}</p>
            <h2 className="escala-h2">{encerrado ? "A gravação está a caminho." : "Garanta sua vaga para 05 de novembro."}</h2>
            <p className="mt-4 max-w-md opacity-80">Quinta-feira, às 16h. Online e gratuito, com espaço para perguntas à Dra. Daniela.</p>
          </div>
          <div className="escala-form-card">
            {encerrado ? (
              <VideoEdicao edicao={edicao} convidado={convidada?.nome} url={`/roda-de-conversa/${TRANSACOES_SLUG}`} />
            ) : (
              <FormInscricao edicaoSlug={TRANSACOES_SLUG} onFechar={() => undefined} compacto />
            )}
          </div>
        </div>
      </section>

      <section className="escala-section bg-background">
        <div className="mx-auto max-w-3xl">
          <p className="escala-eyebrow">Perguntas frequentes</p>
          <h2 className="escala-h2">Antes de se inscrever</h2>
          <Accordion type="single" collapsible className="mt-6">
            {edicao.perguntasFrequentes.map((faq) => (
              <AccordionItem key={faq.pergunta} value={faq.pergunta}>
                <AccordionTrigger className="text-left font-semibold">{faq.pergunta}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.resposta}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
