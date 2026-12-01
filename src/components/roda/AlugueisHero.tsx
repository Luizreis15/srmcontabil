import { ArrowDown, CalendarDays, Clock, MonitorPlay, MessagesSquare } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/roda/Countdown";
import dupla from "@/assets/roda-alugueis-dupla.jpg";

export function AlugueisHero({ encerrado, dataISO, id }: { encerrado: boolean; dataISO: string; id?: string }) {
  return (
    <section id={id} className="roda-legado escala-hero tx-hero al-hero scroll-mt-24">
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
        <div className="al-slash" />
      </div>

      <div className="escala-stage">
        <div className="escala-copy">
          <span className="escala-chip">
            <MessagesSquare className="h-3.5 w-3.5" aria-hidden="true" />
            9ª Roda de Conversa SMR
          </span>
          <h1 className="escala-headline tx-headline">
            Tenho imóveis <span className="escala-6x1">alugados!</span>
          </h1>
          <p className="al-question">O que preciso saber e fazer em 2027?</p>
          <p className="escala-sub">Os impactos da Reforma Tributária nos aluguéis, os cuidados necessários e como preparar seu patrimônio para as novas regras.</p>
        </div>

        <div className="escala-portrait al-portrait">
          <div className="al-photo">
            <img src={dupla} alt="Sueli Rocha, da SMR Assessoria, e o Dr. Leandro Jesuíno, convidado" width={770} height={470} fetchPriority="high" />
          </div>
          <div className="escala-name al-name">
            <span>Com</span>
            <strong>Dr. Leandro Jesuíno</strong>
          </div>
        </div>

        <div className="escala-action" data-hero-action>
          {encerrado ? (
            <p className="escala-finished">Encontro realizado · Gravação em preparação</p>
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
            <li><CalendarDays className="h-4 w-4" aria-hidden="true" />Quinta, 03 de dezembro</li>
            <li><Clock className="h-4 w-4" aria-hidden="true" />16h</li>
            <li><MonitorPlay className="h-4 w-4" aria-hidden="true" />Online e gratuito</li>
          </ul>
          {!encerrado ? <Countdown dataISO={dataISO} className="escala-countdown" /> : null}
        </div>
      </div>
    </section>
  );
}
