import { describe, expect, it } from "vitest";
import {
  getEdicao,
  getEdicoesRealizadas,
  getProximaEdicao,
  rodaEventoEncerrado,
} from "@/data/roda/edicoes";

const slug = "imoveis-alugados-2027";
const anterior = "holdings-aluguel-reforma-tributaria";
const antesDoFim = new Date("2026-12-03T23:59:59-03:00").getTime();
const depoisDoFim = new Date("2026-12-04T00:00:00-03:00").getTime();

describe("gravações das edições anteriores", () => {
  it.each([
    ["da-empresa-ao-legado", "WRxDBz9P53Y"],
    ["fim-escala-6x1-na-pratica", "xFDs-0zKfF0"],
    ["holdings-aluguel-reforma-tributaria", "4QsjLXWHSpA"],
  ])("disponibiliza o vídeo correto em %s", (edicaoSlug, youtubeId) => {
    const edicao = getEdicao(edicaoSlug);
    expect(edicao?.youtubeId).toBe(youtubeId);
    expect(edicao?.status).toBe("gravacao-disponivel");
    expect(edicao?.statusVideo).toBe("disponivel");
  });
});

describe("estado temporal da 9ª Roda de Conversa", () => {
  it("destaca a 9ª edição em 03/12 às 16h", () => {
    expect(rodaEventoEncerrado(antesDoFim)).toBe(false);
    const proxima = getProximaEdicao(antesDoFim);
    expect(proxima?.slug).toBe(slug);
    expect(proxima?.dataISO).toBe("2026-12-03T16:00:00-03:00");
    expect(getEdicoesRealizadas(antesDoFim)[0]?.slug).toBe(anterior);
  });

  it("move a 9ª edição ao acervo sem inventar vídeo", () => {
    expect(rodaEventoEncerrado(depoisDoFim)).toBe(true);
    expect(getProximaEdicao(depoisDoFim)).toBeNull();
    expect(getEdicao(slug, depoisDoFim)?.status).toBe("realizado");
    expect(getEdicao(slug, depoisDoFim)?.youtubeId).toBeFalsy();
  });
});
