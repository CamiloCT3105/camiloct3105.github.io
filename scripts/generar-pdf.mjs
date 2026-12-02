// Genera public/Juan-Camilo-Canas-Toro-CV.pdf a partir de cv.html (usa Microsoft Edge instalado).
// Uso: npm run pdf   (volver a ejecutarlo después de editar src/datos.ts)
import { chromium } from "playwright-core";
import { createServer } from "vite";

const servidor = await createServer({ server: { port: 5199 }, logLevel: "error" });
await servidor.listen();
const navegador = await chromium.launch({ channel: "msedge" });
try {
  const pagina = await navegador.newPage({ colorScheme: "light" });
  await pagina.goto(`${servidor.resolvedUrls.local[0]}cv.html`, { waitUntil: "networkidle" });
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.pdf({ path: "public/Juan-Camilo-Canas-Toro-CV.pdf", preferCSSPageSize: true, printBackground: true });
  console.log("PDF generado en public/Juan-Camilo-Canas-Toro-CV.pdf");
} finally {
  await navegador.close();
  await servidor.close();
}
