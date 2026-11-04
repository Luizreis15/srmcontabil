import { ArrowDown, CalendarDays, MonitorPlay, Sparkles } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/roda/Countdown";
import daniela from "@/assets/roda-daniela.png";

function Globo() {
  return (
    <svg className="tx-globe" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <radialGradient id="txg" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="hsl(var(--primary-foreground))" stopOpacity=".55" />
          <stop offset="45%" stopColor="hsl(var(--primary))" stopOpacity=".55" />
          <stop offset="100%" stopColor="hsl(var(--navy-deep))" stopOpacity=".2" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="180" fill="url(#txg)" />
      <g className="tx-globe-lines" fill="none" stroke="hsl(var(--primary-foreground))" strokeOpacity=".28" strokeWidth="1">
        <circle cx="200" cy="200" r="180" />
        <ellipse cx="200" cy="200" rx="180" ry="60" />
        <ellipse cx="200" cy="200" rx="180" ry="120" />
        <ellipse cx="200" cy="200" rx="60" ry="180" />
        <ellipse cx="200" cy="200" rx="120" ry="180" />
        <line x1="20" y1="200" x2="380" y2="200" />
        <line x1="200" y1="20" x2="200" y2="380" />
      </g>
      <g className="tx-arcs" fill="none" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" strokeLinecap="round">
        <path d="M70 150 Q200 40 320 130" />
        <path d="M90 270 Q210 170 330 250" />
        <path d="M130 90 Q260 200 160 330" />
      </g>
      {[[70, 150], [320, 130], [90, 270], [330, 250], [160, 330], [130, 90]].map(([x, y]) => (
        <circle key={`${x}-${y}`} className="tx-node" cx={x} cy={y} r="4" fill="hsl(var(--primary-foreground))" />
      ))}
    </svg>
  );
}

export function TransacoesHero({ encerrado, dataISO, id }: { encerrado: boolean; dataISO: string; id?: string }) {
  return (
    <section id={id} className="roda-legado escala-hero tx-hero scroll-mt-24">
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
            7ª Roda de Conversa SMR
          </span>
          <h1 className="escala-headline tx-headline">
            Transações e oportunidades <span className="escala-6x1">tributárias</span>
          </h1>
          <p className="escala-sub">
            Fique de olho nas transações e na abertura de empresas no exterior. O que observar, quais os riscos e como agir com mais segurança?
          </p>
        </div>

        <div className="escala-portrait tx-portrait">
          <Globo />
          <img src={daniela} alt="Dra. Daniela Marinho, advogada convidada" width={800} height={848} fetchPriority="high" />
          <div className="escala-name">
            <strong>Dra. Daniela Marinho</strong>
            <span>Advogada tributarista · Marinho Advogados</span>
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
            <li><CalendarDays className="h-4 w-4" aria-hidden="true" />Quinta, 05 de novembro · 16h</li>
            <li><MonitorPlay className="h-4 w-4" aria-hidden="true" />Online e gratuito</li>
          </ul>
          {!encerrado ? <Countdown dataISO={dataISO} className="escala-countdown" /> : null}
        </div>
      </div>
    </section>
  );
}
