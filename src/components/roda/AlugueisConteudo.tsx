import { Home, Landmark, ShieldCheck, Target, Scale, Users, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/roda/Reveal";
import { FormInscricao } from "@/components/roda/FormInscricao";
import { VideoEdicao } from "@/components/roda/VideoEdicao";
import { getEdicao } from "@/data/roda/edicoes";
import { getEspecialista } from "@/data/roda/especialistas";

export const ALUGUEIS_SLUG = "imoveis-alugados-2027";

const avaliar = [
  { icon: Home, titulo: "Impactos nos aluguéis", texto: "O que a Reforma Tributária muda para quem recebe aluguel." },
  { icon: ShieldCheck, titulo: "Cuidados necessários", texto: "O que observar agora para não ser pego de surpresa." },
  { icon: Landmark, titulo: "Patrimônio preparado", texto: "Como organizar seus imóveis para as novas regras de 2027." },
];

const pilares = [
  { icon: Users, titulo: "Pessoa física com imóveis alugados" },
  { icon: Target, titulo: "Empresas que recebem aluguel" },
  { icon: Scale, titulo: "Quem planeja o patrimônio da família" },
];

const compartilhar = `https://wa.me/?text=${encodeURIComponent("Tem imóveis alugados? Essa Roda de Conversa é para você: https://smrcontabil.com.br/roda-de-conversa/imoveis-alugados-2027")}`;

export function AlugueisConteudo({ encerrado }: { encerrado: boolean }) {
  const edicao = getEdicao(ALUGUEIS_SLUG);
  const convidada = getEspecialista("leandro-jesuino");
  if (!edicao) return null;

  return (
    <>
      <section className="escala-section bg-background">
        <div className="mx-auto max-w-6xl">
          <p className="escala-eyebrow">O que vamos conversar</p>
          <h2 className="escala-h2">Aluguel e Reforma Tributária, sem complicação.</h2>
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
          <p className="escala-eyebrow escala-eyebrow-light">Para quem é</p>
          <h2 className="escala-h2">Tem imóveis alugados? Essa conversa é para você.</h2>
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
          <p className="mt-8 text-lg font-semibold opacity-90">Planejar hoje evita surpresas em 2027.</p>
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
            <h2 className="escala-h2">{encerrado ? "A gravação está a caminho." : "Garanta sua vaga para 03 de dezembro."}</h2>
            <p className="mt-4 max-w-md opacity-80">Quinta-feira, às 16h. Online e gratuito, com espaço para perguntas ao Dr. Leandro e condução de Sueli Rocha, da SMR Assessoria.</p>
          </div>
          <div className="escala-form-card">
            {encerrado ? (
              <VideoEdicao edicao={edicao} convidado={convidada?.nome} url={`/roda-de-conversa/${ALUGUEIS_SLUG}`} />
            ) : (
              <FormInscricao edicaoSlug={ALUGUEIS_SLUG} onFechar={() => undefined} compacto />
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

      <section className="escala-section escala-dark">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
          <h2 className="escala-h2 max-w-lg">Participe e compartilhe com quem também possui imóveis alugados.</h2>
          <Button asChild size="lg" className="escala-button shrink-0">
            <a href={compartilhar} target="_blank" rel="noopener noreferrer">
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Compartilhar no WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
