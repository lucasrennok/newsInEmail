# newsInEmail

Busca notícias de várias fontes e envia, **automaticamente e todo dia no
horário configurado**, um resumo por email com um template HTML bonito.

As fontes atuais são a [NewsAPI](https://newsapi.org) (manchetes do Brasil e dos
EUA) e a [API do New York Times](https://developer.nytimes.com). Cada fonte é
isolada: se uma falhar ou não tiver chave, as outras continuam normalmente.

<img src="generateHtml/emailPreview.png" width="420" alt="Prévia do email gerado" />

## :package: Instalação

Requer **Node.js 18+**.

```sh
npm install
cp .env.example .env   # e preencha as variáveis
```

## :key: Configuração (`.env`)

| Variável | Descrição |
| --- | --- |
| `API_KEY` | Chave da NewsAPI (opcional, mas recomendada) |
| `API_KEY_NYT` | Chave da API do New York Times (opcional) |
| `EMAIL_USER` | Email que vai **enviar** (ex.: conta Gmail) |
| `EMAIL_PASS` | Senha de app do Gmail (não a senha normal) |
| `TO_EMAIL` | Email que vai **receber** o resumo |
| `SEND_HOUR` | Hora do envio diário (0–23, padrão `8`) |
| `SEND_MINUTE` | Minuto do envio (0–59, padrão `0`) |
| `ARTICLES_PER_SOURCE` | Quantas notícias por fonte (padrão `5`) |

> **Gmail:** use uma *Senha de app* (App Password), gerada nas configurações de
> segurança da conta Google com verificação em duas etapas ativada. A senha
> comum não funciona para SMTP.

## :rocket: Como usar

```sh
# Agenda o envio diário no horário do .env e fica rodando
npm start

# Envia o resumo agora (ótimo para testar o envio de verdade)
npm run send

# Gera uma prévia do email (generateHtml/preview.html) sem chaves nem envio
npm run preview
```

## :art: Templates

O email é montado em duas partes, para ficar fácil de customizar:

- **`generateHtml/templates/newsTemplate.js`** — o card de uma notícia
  (título, fonte, resumo, imagem e link).
- **`generateHtml/templates/emailLayout.js`** — o layout externo (cabeçalho com
  gradiente, área de conteúdo e rodapé).

Ambos usam [Handlebars](https://handlebarsjs.com) e **estilos inline**, porque a
maioria dos clientes de email (Gmail, Outlook) ignora `<style>` e CSS externo. O
template aceita tanto o formato da NewsAPI quanto o do NYT — os campos são
normalizados automaticamente.

Para ver o resultado sem enviar nada, rode `npm run preview` e abra o
`generateHtml/preview.html` no navegador.

## :file_folder: Estrutura

```
index.js                         # coleta + agendamento + envio
scripts/preview.js               # gera uma prévia local do email
generateHtml/
  generateHtml.js                # monta os cards e envolve no layout
  templates/
    newsTemplate.js              # card de uma notícia
    emailLayout.js               # layout do email (header/footer)
```
