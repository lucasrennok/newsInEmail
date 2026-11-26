const handlebars = require("handlebars");

// Card de uma notícia. Estilos inline porque clientes de email
// (Gmail, Outlook etc.) costumam ignorar <style> e CSS externo.
const html = `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px 0;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;background:#ffffff;">
    <tr>
      {{#if image}}
      <td width="120" valign="top" style="padding:0;">
        <img src="{{image}}" width="120" alt="" style="display:block;width:120px;height:100%;object-fit:cover;" />
      </td>
      {{/if}}
      <td valign="top" style="padding:14px 16px;font-family:Arial,Helvetica,sans-serif;">
        {{#if source}}<div style="font-size:12px;color:#6b7280;margin-bottom:4px;">{{source}}</div>{{/if}}
        <a href="{{url}}" target="_blank" rel="noopener noreferrer" style="font-size:16px;font-weight:bold;color:#111827;text-decoration:none;line-height:1.3;">{{title}}</a>
        {{#if description}}<p style="margin:8px 0 0 0;font-size:14px;color:#4b5563;line-height:1.5;">{{description}}</p>{{/if}}
        <div style="margin-top:10px;">
          <a href="{{url}}" target="_blank" rel="noopener noreferrer" style="font-size:13px;color:#2563eb;text-decoration:none;font-weight:bold;">Ler a notícia &rsaquo;</a>
        </div>
      </td>
    </tr>
  </table>
`;

const compiled = handlebars.compile(html);

/**
 * Monta o card de uma notícia. Aceita o formato tanto da NewsAPI quanto da
 * NYT, normalizando os campos.
 */
function newsTemplate(article = {}) {
  const context = {
    title: article.title || article.headline?.main || "(sem título)",
    url: article.url || "#",
    description: article.description || article.abstract || "",
    image: article.urlToImage || article.image || "",
    source:
      (article.source && article.source.name) || article.source || article.byline || "",
  };
  return compiled(context);
}

module.exports = newsTemplate;
