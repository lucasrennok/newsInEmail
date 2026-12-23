"use strict";

require("dotenv").config();
const axios = require("axios");
const nodemailer = require("nodemailer");
const cron = require("node-cron");

const generateHtml = require("./generateHtml/generateHtml");
const { wrapEmail } = generateHtml;

// --------------------------------------------------------------------------
// Configuração (tudo via variáveis de ambiente — veja .env.example)
// --------------------------------------------------------------------------
const {
  API_KEY, // NewsAPI (https://newsapi.org)
  API_KEY_NYT, // New York Times API
  EMAIL_USER,
  EMAIL_PASS,
  TO_EMAIL,
  SEND_HOUR = "8",
  SEND_MINUTE = "0",
  ARTICLES_PER_SOURCE = "5",
} = process.env;

const LIMIT = Number(ARTICLES_PER_SOURCE) || 5;

// --------------------------------------------------------------------------
// Coleta de notícias (cada fonte isolada: se uma falhar, as outras seguem)
// --------------------------------------------------------------------------
async function fetchNewsApi(country) {
  if (!API_KEY) return [];
  const url = `https://newsapi.org/v2/top-headlines?country=${country}&pageSize=${LIMIT}&apiKey=${API_KEY}`;
  const { data } = await axios.get(url);
  return data.articles || [];
}

async function fetchNyt() {
  if (!API_KEY_NYT) return [];
  const url = `https://api.nytimes.com/svc/topstories/v2/home.json?api-key=${API_KEY_NYT}`;
  const { data } = await axios.get(url);
  // Normaliza para o formato usado pelo template.
  return (data.results || []).slice(0, LIMIT).map((r) => ({
    title: r.title,
    url: r.url,
    description: r.abstract,
    image: (r.multimedia && r.multimedia[0] && r.multimedia[0].url) || "",
    source: { name: "The New York Times" },
  }));
}

async function collectArticles() {
  const results = await Promise.allSettled([
    fetchNewsApi("br"),
    fetchNewsApi("us"),
    fetchNyt(),
  ]);

  const articles = [];
  for (const r of results) {
    if (r.status === "fulfilled") {
      articles.push(...r.value);
    } else {
      console.error("Falha ao buscar uma fonte de notícias:", r.reason?.message);
    }
  }
  return articles;
}

// --------------------------------------------------------------------------
// Envio
// --------------------------------------------------------------------------
function createTransporter() {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
  });
}

async function sendDigest() {
  const articles = await collectArticles();
  const cards = generateHtml(articles);
  const html = wrapEmail(cards, {
    subject: "Notícias Diárias",
    date: new Date().toLocaleDateString("pt-BR"),
  });

  const transporter = createTransporter();
  const info = await transporter.sendMail({
    from: `"Notícias Diárias" <${EMAIL_USER}>`,
    to: TO_EMAIL,
    subject: `🗞️ Notícias de ${new Date().toLocaleDateString("pt-BR")}`,
    html,
  });

  console.log(`Email enviado (${articles.length} notícias): ${info.messageId}`);
  return info;
}

// --------------------------------------------------------------------------
// Agendamento (roda todo dia no horário configurado) ou envio imediato.
//   node index.js        -> agenda o envio diário
//   node index.js --now  -> envia agora (útil para testar)
// --------------------------------------------------------------------------
function main() {
  if (process.argv.includes("--now")) {
    sendDigest().catch((err) => {
      console.error("Erro ao enviar:", err.message);
      process.exitCode = 1;
    });
    return;
  }

  const hora = Number(SEND_HOUR);
  const minuto = Number(SEND_MINUTE);
  if (!Number.isInteger(hora) || hora < 0 || hora > 23 || !Number.isInteger(minuto) || minuto < 0 || minuto > 59) {
    console.error("SEND_HOUR deve ser 0-23 e SEND_MINUTE 0-59.");
    process.exitCode = 1;
    return;
  }

  cron.schedule(
    `${minuto} ${hora} * * *`,
    () => {
      sendDigest().catch((err) => console.error("Erro no envio agendado:", err.message));
    },
    { timezone: "America/Sao_Paulo" }
  );

  console.log(
    `Agendado: envio diário às ${SEND_HOUR}:${String(SEND_MINUTE).padStart(2, "0")} (America/Sao_Paulo).`
  );
}

if (require.main === module) {
  main();
}

module.exports = { collectArticles, sendDigest };
