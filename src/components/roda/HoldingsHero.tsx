import { ArrowDown, CalendarDays, MonitorPlay, Sparkles } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/roda/Countdown";
import luiz from "@/assets/roda-luiz.png";

export function HoldingsHero({ encerrado, dataISO, id }: { encerrado: boolean; dataISO: string; id?: string }) {
  return (
    <section id={id} className="roda-legado escala-hero tx-hero hd-hero scroll-mt-24">
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@500;600;700;800&display=swap"
        />
      </Helmet>

      <div className="escala-bg" aria-hidden="true">
        <div className="tx-wave tx-wave-1" />
        <div className="tx-wave tx-wave-2" />
        <div className="tx-dots" />
        <div className="escala-glow" />
      </div>

      <div className="escala-stage">
        <div className="escala-copy">
          <span className="escala-chip">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            8ª Roda de Conversa SMR
          </span>
          <h1 className="escala-headline tx-headline">
            Holdings e <span className="escala-6x1">aluguel</span>
          </h1>
          <p className="escala-sub">O que muda com a Reforma Tributária? As holdings continuam vantajosas e quais são os impactos sobre os aluguéis.</p>
        </div>

        <div className="escala-portrait hd-portrait">
          <div className="escala-ring" aria-hidden="true" />
          <div className="hd-photo">
            <img src={luiz} alt="Dr. Luiz Otávio Benedito, advogado convidado" width={329} height={390} fetchPriority="high" />
          </div>
          <div className="escala-name">
            <strong>Dr. Luiz Otávio Benedito</strong>
            <span>Sócio · Marinho Advogados · Direito Empresarial</span>
          </div>
        </div>

        <div className="escala-action" data-hero-action>
          {encerrado ? (
            <Button asChild size="lg" className="escala-button">
              <a href="#inscricao">
                Assistir gravação
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          ) : (
            <Button asChild size="lg" className="escala-button">
              <a href="#inscricao">
                Garantir minha vaga gratuita
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          )}
        </div>

        <div className="escala-details">
          <ul className="escala-meta">
            <li><CalendarDays className="h-4 w-4" aria-hidden="true" />Quinta, 19 de novembro · 15h</li>
            <li><MonitorPlay className="h-4 w-4" aria-hidden="true" />Online e gratuito</li>
          </ul>
          <p className="hd-note">Em razão do feriado, começaremos 1 hora mais cedo.</p>
          {!encerrado ? <Countdown dataISO={dataISO} className="escala-countdown" /> : null}
        </div>
      </div>
    </section>
  );
}
