"use strict";

// Gera um arquivo HTML de exemplo do email, usando notícias fictícias —
// serve para visualizar o template sem precisar de chaves de API nem enviar
// nada. Uso: `npm run preview` -> gera generateHtml/preview.html
const fs = require("fs");
const path = require("path");
const generateHtml = require("../generateHtml/generateHtml");
const { wrapEmail } = generateHtml;

const sampleArticles = [
  {
    title: "Nova missão espacial deve mapear asteroides próximos à Terra",
    description:
      "A agência divulgou o cronograma da missão, que começa no próximo ano e deve durar três anos.",
    url: "https://example.com/noticia-1",
    image: "https://picsum.photos/seed/space/240/180",
    source: { name: "Ciência Hoje" },
  },
  {
    title: "Documentário sobre oceanos ganha prêmio internacional",
    description:
      "A produção acompanha pesquisadores durante dois anos de expedições em alto-mar.",
    url: "https://example.com/noticia-2",
    image: "https://picsum.photos/seed/ocean/240/180",
    source: { name: "Cultura & Cinema" },
  },
  {
    title: "Mercado de tecnologia cresce e abre novas vagas na área de segurança",
    description:
      "Empresas buscam profissionais de cibersegurança para reforçar times de defesa.",
    url: "https://example.com/noticia-3",
    source: { name: "Tech Brasil" },
  },
];

const cards = generateHtml(sampleArticles);
const html = wrapEmail(cards, { subject: "Notícias Diárias", date: new Date().toLocaleDateString("pt-BR") });

const out = path.join(__dirname, "..", "generateHtml", "preview.html");
fs.writeFileSync(out, html);
console.log(`Preview gerado em: ${out}`);
