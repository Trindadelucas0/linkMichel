import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (file) => readFileSync(resolve(root, file), "utf8");

const index = read("index.html");
const styles = read("styles.css");
const headers = read("_headers");
const manifest = JSON.parse(read("site.webmanifest"));

const publicLinks = [
  "https://chat.whatsapp.com/CvrEnNZQg7V8JluXYFlEc5",
  "https://www.youtube.com/@Michel_Investidor",
  "https://www.instagram.com/michel_investidor",
];

const variationFiles = [
  "variacoes/mercado.html",
  "variacoes/premium.html",
  "variacoes/claro.html",
];

for (const link of publicLinks) {
  assert(index.includes(`href="${link}"`), `Link público ausente: ${link}`);
}

for (const file of [
  "index.html",
  "404.html",
  "styles.css",
  "_headers",
  "robots.txt",
  "site.webmanifest",
  "assets/favicon.svg",
  "assets/michel-investidor.jpg",
  "assets/michel-investidor.webp",
  "DOCUMENTACAO-SISTEMA.md",
  "docs/como-usar-o-sistema.md",
  "assets/social-icons-outline.svg",
  "variacoes/index.html",
  "variacoes/variacoes.css",
  ...variationFiles,
]) {
  assert(existsSync(resolve(root, file)), `Arquivo obrigatório ausente: ${file}`);
}

assert(index.includes('lang="pt-BR"'), "Idioma pt-BR não configurado");
assert(index.includes('rel="noopener noreferrer"'), "Proteção dos links externos ausente");
assert(index.includes('social-icon--whatsapp'), "Identidade do ícone WhatsApp ausente");
assert(index.includes('social-icon--youtube'), "Identidade do ícone YouTube ausente");
assert(index.includes('social-icon--instagram') && index.includes('instagram-gradient'), "Gradiente do Instagram ausente");
assert(styles.includes("#25d366") && styles.includes("#ff0033"), "Cores oficiais dos ícones ausentes");
assert(styles.includes("--font-body: Inter, ui-sans-serif, system-ui"), "Tipografia sem serifa não configurada");
assert(!index.includes("<script"), "A página pública não deve carregar JavaScript");
assert(styles.includes("prefers-reduced-motion: reduce"), "Movimento reduzido não tratado");
assert(styles.includes("min-width: 320px"), "Largura mínima de 320 px não protegida");
assert(headers.includes("Content-Security-Policy:"), "CSP do Cloudflare ausente");
assert(headers.includes("X-Content-Type-Options: nosniff"), "Header nosniff ausente");
assert.equal(manifest.lang, "pt-BR", "Idioma do manifest incorreto");
assert(statSync(resolve(root, "assets/michel-investidor.webp")).size < 100_000, "WebP acima de 100 KB");
assert(statSync(resolve(root, "assets/michel-investidor.jpg")).size < 300_000, "JPG de reserva acima de 300 KB");

for (const file of variationFiles) {
  const variation = read(file);

  for (const link of publicLinks) {
    assert(variation.includes(`href="${link}"`), `Link público ausente em ${file}: ${link}`);
  }

  assert(variation.includes('content="noindex, nofollow"'), `Proteção noindex ausente em ${file}`);
  assert(!variation.includes("<script"), `A variação ${file} não deve carregar JavaScript`);
}

console.log("Verificações concluídas: arquivos, links, segurança, acessibilidade e imagens.");
