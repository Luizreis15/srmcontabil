import { Building2, Home, Landmark, ShieldCheck, Target, Scale } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/roda/Reveal";
import { FormInscricao } from "@/components/roda/FormInscricao";
import { VideoEdicao } from "@/components/roda/VideoEdicao";
import { getEdicao } from "@/data/roda/edicoes";
import { getEspecialista } from "@/data/roda/especialistas";

export const HOLDINGS_SLUG = "holdings-aluguel-reforma-tributaria";

const avaliar = [
  { icon: Building2, titulo: "Holdings", texto: "Elas continuam vantajosas para o planejamento tributário e sucessório?" },
  { icon: Home, titulo: "Aluguéis", texto: "Quais são os impactos da Reforma Tributária sobre a renda de aluguel?" },
  { icon: Landmark, titulo: "Reforma Tributária", texto: "O que muda na prática e o que revisar antes de decidir." },
];

const pilares = [
  { icon: ShieldCheck, titulo: "Revise a estrutura" },
  { icon: Target, titulo: "Entenda os impactos" },
  { icon: Scale, titulo: "Decida com mais segurança" },
];

export function HoldingsConteudo({ encerrado }: { encerrado: boolean }) {
  const edicao = getEdicao(HOLDINGS_SLUG);
  const convidada = getEspecialista("luiz-otavio-benedito");
  if (!edicao) return null;

  return (
    <>
      <section className="escala-section bg-background">
        <div className="mx-auto max-w-6xl">
          <p className="escala-eyebrow">O que muda com a Reforma Tributária?</p>
          <h2 className="escala-h2">Holdings e aluguel em uma conversa direta.</h2>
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
          <p className="escala-eyebrow escala-eyebrow-light">Antes de decidir</p>
          <h2 className="escala-h2">Informação hoje, decisão melhor amanhã.</h2>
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
              <p className="escala-eyebrow">Convidado</p>
              <h2 className="escala-h2">{convidada.nome}</h2>
              <p className="mt-2 text-sm font-semibold text-primary">{convidada.cargo}{convidada.empresa ? ` · ${convidada.empresa}` : ""}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{convidada.minicurriculo}</p>
              <ul className="mt-5 space-y-1.5 text-sm text-muted-foreground">
                {convidada.formacao.slice(0, 3).map((f) => <li key={f}>— {f}</li>)}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <section id="inscricao" className="escala-section escala-form-wrap scroll-mt-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="escala-eyebrow escala-eyebrow-light">{encerrado ? "Encontro realizado" : "Inscrições abertas"}</p>
            <h2 className="escala-h2">{encerrado ? "Assista à gravação desta conversa." : "Garanta sua vaga para 19 de novembro."}</h2>
            <p className="mt-4 max-w-md opacity-80">Quinta-feira, às 15h (1 hora mais cedo por causa do feriado). Online e gratuito, com espaço para perguntas ao Dr. Luiz Otávio.</p>
          </div>
          <div className="escala-form-card">
            {encerrado ? (
              <VideoEdicao edicao={edicao} convidado={convidada?.nome} url={`/roda-de-conversa/${HOLDINGS_SLUG}`} />
            ) : (
              <FormInscricao edicaoSlug={HOLDINGS_SLUG} onFechar={() => undefined} compacto />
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
