import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CANAL_APP_QR } from "@/lib/canal";

// El QR de descarga de URES TV es un archivo propio en public/ (no depende de un sitio externo).
describe("Canal URES TV: QR de descarga", () => {
  const ruta = join(process.cwd(), "public", CANAL_APP_QR);

  it("apunta a un archivo propio que existe en public/", () => {
    expect(CANAL_APP_QR.startsWith("/")).toBe(true);
    expect(existsSync(ruta)).toBe(true);
  });

  it("es un SVG con viewBox, para que se escale sin recortarse", () => {
    expect(readFileSync(ruta, "utf8")).toMatch(/^<svg[^>]*viewBox="0 0 \d+ \d+"/);
  });
});
