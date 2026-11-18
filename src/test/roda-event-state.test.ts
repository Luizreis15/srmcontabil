import { describe, expect, it } from "vitest";
import {
  getEdicao,
  getEdicoesRealizadas,
  getProximaEdicao,
  rodaEventoEncerrado,
} from "@/data/roda/edicoes";

const slug = "holdings-aluguel-reforma-tributaria";
const anterior = "transacoes-oportunidades-tributarias";
const antesDoFim = new Date("2026-11-19T23:59:59-03:00").getTime();
const depoisDoFim = new Date("2026-11-20T00:00:00-03:00").getTime();

describe("estado temporal da 8ª Roda de Conversa", () => {
  it("destaca a 8ª edição em 19/11 às 15h", () => {
    expect(rodaEventoEncerrado(antesDoFim)).toBe(false);
    const proxima = getProximaEdicao(antesDoFim);
    expect(proxima?.slug).toBe(slug);
    expect(proxima?.dataISO).toBe("2026-11-19T15:00:00-03:00");
    expect(getEdicoesRealizadas(antesDoFim)[0]?.slug).toBe(anterior);
  });

  it("move a 8ª edição ao acervo sem inventar vídeo", () => {
    expect(rodaEventoEncerrado(depoisDoFim)).toBe(true);
    expect(getProximaEdicao(depoisDoFim)).toBeNull();
    expect(getEdicao(slug, depoisDoFim)?.status).toBe("realizado");
    expect(getEdicao(slug, depoisDoFim)?.youtubeId).toBeFalsy();
  });
});
