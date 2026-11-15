# Ficha 08 – Uma API REST com Express

## Como correr
1. Instalar dependências: `npm install`
2. Iniciar o servidor: `npm run dev` (corre em `http://localhost:3000`)
3. Executar os testes automáticos (com o servidor a correr noutro terminal): `node check.mjs`

## O que está feito
- **Parte 1 (GET):** Rota `/api/health`, `/api/items` (com pesquisa `?q=` via `search()`) e `/api/items/:id` (com resposta 404 em JSON).
- **Parte 2 (POST):** Middleware `express.json()`, validação de `name` e `price` com resposta `400 { errors }` ou criação com `201`.
- **Parte 3 (PUT, DELETE, Router e Middlewares):** Rotas `PUT` e `DELETE` (204), extração para `src/items/router.js`, middleware logger e handler 404 global em JSON.

## Declaração de uso de IA
Foi utilizado apoio de IA (Gemini) em casa para revisão da estrutura do código, bateria de testes e formatação do README.

## Respostas às perguntas de reflexão
1. **Estado 404 e `fetch`:** É o servidor quem define o código de estado (`res.status(404)`). O `fetch` apenas rejeita a Promise quando há falha de rede (sem resposta); um 404 é uma resposta HTTP válida e estruturada (com JSON de erro) que o cliente deve ler através de `res.ok`.
2. **Ordem do `express.json()` e falta de `Content-Type`:** Os middlewares correm em sequência pela ordem de `app.use()`; se `express.json()` viesse depois das rotas, `req.body` ainda não estaria preenchido. Sem `Content-Type: application/json`, o middleware não processa o corpo e `req.body` fica `undefined` (tratado com `req.body ?? {}` para devolver 400).
3. **Memória no Servidor vs `create()` local do M1 e M2:** No M1 e agora, os dados estão num array em RAM (volátil). A diferença é que no M1 o estado vivia apenas na aba do browser de um utilizador (perdendo-se no F5), enquanto na Ficha 08 vive no processo Node e é partilhado entre clientes até o servidor reiniciar. No M2, o MongoDB garantirá persistência em disco.
4. **Express (Node) vs Laravel (PHP):** A rota, o controlador/handler e o retorno JSON/status cumprem o mesmo papel. Contudo, o Node mantém um único processo contínuo em memória que serve todos os pedidos (permitindo partilhar o array `items`), enquanto o PHP tradicional inicia e destrói o estado a cada pedido HTTP.