const handlebars = require("handlebars");

// Layout externo do email (cabeçalho + conteúdo + rodapé).
const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{subject}}</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f6;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:24px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:94%;">
          <tr>
            <td style="background:linear-gradient(90deg,#2563eb,#06b6d4);border-radius:12px 12px 0 0;padding:22px 24px;font-family:Arial,Helvetica,sans-serif;">
              <div style="font-size:20px;font-weight:bold;color:#ffffff;">🗞️ Notícias Diárias</div>
              <div style="font-size:13px;color:#e0f2fe;margin-top:4px;">{{date}}</div>
            </td>
          </tr>
          <tr>
            <td style="background:#f3f4f6;padding:20px 12px;">
              {{{content}}}
            </td>
          </tr>
          <tr>
            <td style="padding:16px 24px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#9ca3af;text-align:center;">
              Você está recebendo este resumo automático de notícias.<br />
              Enviado por newsInEmail · NO-REPLY
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

const compiled = handlebars.compile(html);

/**
 * Envolve o HTML das notícias no layout completo do email.
 * @param {string} content  HTML dos cards de notícia.
 * @param {object} [meta]   { subject, date }
 */
function emailLayout(content, meta = {}) {
  return compiled({
    content,
    subject: meta.subject || "Notícias Diárias",
    date: meta.date || new Date().toLocaleDateString("pt-BR"),
  });
}

module.exports = emailLayout;
