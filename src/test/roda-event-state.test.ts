import { describe, expect, it } from "vitest";
import {
  getEdicao,
  getEdicoesRealizadas,
  getProximaEdicao,
  rodaEventoEncerrado,
} from "@/data/roda/edicoes";

const slug = "transacoes-oportunidades-tributarias";
const anterior = "fim-escala-6x1-na-pratica";
const antesDoFim = new Date("2026-11-05T23:59:59-03:00").getTime();
const depoisDoFim = new Date("2026-11-06T00:00:00-03:00").getTime();

describe("estado temporal da 7ª Roda de Conversa", () => {
  it("destaca a 7ª edição em 05/11 às 16h", () => {
    expect(rodaEventoEncerrado(antesDoFim)).toBe(false);
    const proxima = getProximaEdicao(antesDoFim);
    expect(proxima?.slug).toBe(slug);
    expect(proxima?.dataISO).toBe("2026-11-05T16:00:00-03:00");
    expect(getEdicoesRealizadas(antesDoFim)[0]?.slug).toBe(anterior);
  });

  it("move a 7ª edição ao acervo sem inventar vídeo", () => {
    expect(rodaEventoEncerrado(depoisDoFim)).toBe(true);
    expect(getProximaEdicao(depoisDoFim)).toBeNull();
    expect(getEdicao(slug, depoisDoFim)?.status).toBe("realizado");
    expect(getEdicao(slug, depoisDoFim)?.youtubeId).toBeFalsy();
  });
});
