const newsTemplate = require("./templates/newsTemplate");
const emailLayout = require("./templates/emailLayout");

/**
 * Gera os cards de notícia a partir de uma lista de artigos.
 * @param {Array}  articles
 * @param {number} [limit=9999]
 * @returns {string} HTML dos cards (sem o layout externo)
 */
const generateHtml = (articles = [], limit = 9999) => {
  if (!Array.isArray(articles)) return "";
  return articles
    .slice(0, limit)
    .map((article) => newsTemplate(article))
    .join("");
};

/**
 * Monta o email completo (layout + cards). Se não houver notícias, devolve
 * uma mensagem amigável no lugar.
 * @param {string} cardsHtml  HTML já gerado por generateHtml()
 * @param {object} [meta]     { subject, date }
 */
const wrapEmail = (cardsHtml, meta = {}) => {
  const content =
    cardsHtml && cardsHtml.trim()
      ? cardsHtml
      : '<p style="font-family:Arial,sans-serif;color:#6b7280;text-align:center;">Nenhuma notícia encontrada hoje.</p>';
  return emailLayout(content, meta);
};

module.exports = generateHtml;
module.exports.generateHtml = generateHtml;
module.exports.wrapEmail = wrapEmail;
