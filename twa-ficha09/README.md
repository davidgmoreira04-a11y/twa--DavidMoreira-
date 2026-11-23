# TWA — Ficha 09: Estrutura, validação e erros

API REST em Node.js e Express estruturada por entidades, com configuração por variáveis de ambiente, validação de dados com Zod e gestão centralizada de erros.

## Estrutura do projeto

- `src/server.js` — arranque do servidor (`app.listen`).
- `src/app.js` — configuração do Express, middlewares, rotas e tratamento de erros.
- `src/config.js` — leitura das variáveis de ambiente (`PORT`).
- `src/validate.js` — middleware genérico de validação com Zod.
- `src/errors.js` — classe `HttpError`, função `notFound` e `errorHandler` centralizado.
- `src/entities/items/` — dados (`data.js`), rotas (`router.js`) e schemas de validação (`schema.js`).

## Como executar

1. Instalar as dependências:
   ```bash
   npm install

## Declaração de uso de IA

## Declaração de uso de IA

Foi utilizada inteligência artificial (Gemini) em casa como ferramenta de apoio para esclarecer dúvidas sobre o enunciado, validar a organização dos ficheiros e ajudar na depuração de erros pontuais de importação e de comandos de teste no PowerShell.