# TWA — Ficha 10: MongoDB com Mongoose

A API da Ficha 09 passa a guardar os dados no MongoDB (via Mongoose). Os caminhos, os estados e o JSON de erro não mudam; o identificador passa a ser o `_id` do MongoDB (string de 24 caracteres).

## Como correr

Pré-requisitos: Node 22.9+ e MongoDB a correr em `127.0.0.1:27017`.

```bash
npm install
cp .env.example .env     # opcional: sem .env usa mongodb://127.0.0.1:27017/twa-ficha10
npm run seed             # developers: 10 · items: 10 (pode correr várias vezes sem duplicar)
npm run dev              # MongoDB: twa-ficha10 · http://localhost:3000
npm run check            # noutro terminal, com o servidor ligado (correr o seed antes)
```

## O que está feito

- `src/db.js` — ligação ao MongoDB (único sítio que conhece o URI, lido do `.env`); `server.js` liga à base de dados antes de abrir a porta.
- `src/entities/items/model.js` — modelo `Item`: tipos, `required`, `minlength`, `min`, `enum` (as mesmas `CATEGORIES` do `schema.js`), `default`, `timestamps` e `developer` como `ref`.
- `src/entities/developers/{model,router}.js` — entidade `Developer` (`GET /api/developers`, `GET /api/developers/:id`). No meu catálogo de jogos o "autor" de cada item é o estúdio que o desenvolveu, por isso a entidade `authors` da ficha chama-se aqui `developers`.
- `src/seed.js` — `npm run seed`: primeiro os developers (únicos, tirados do `items.json`), depois os itens com o `_id` do developer no lugar do objeto embutido. Apaga antes de inserir, por isso não duplica.
- `router.js` dos itens sobre o modelo: procura (`q`), filtro por `category`, ordenação e paginação feitas pela base de dados; `orFail` → 404; `populate` no detalhe; `findByIdAndUpdate` com `returnDocument: 'after'` e `runValidators: true`.
- `src/errors.js` — dois ramos novos: `ValidationError` → 400 `{ errors }` (mesmo formato do zod) e `CastError` no `_id` → 404.
- `check.mjs` adaptado aos `_id` (usa o primeiro da lista, `000000000000000000000000` e `abc`).
- Bónus: **A** (`PATCH /:id`), **B** (recusa um `developer` inexistente com 400), **D** (`GET /api/developers/:id` devolve também os itens desse developer).

## Declaração de uso de IA

Foi utilizada inteligência artificial (Claude) em casa como apoio na passagem do código para o Mongoose, na adaptação do `check.mjs` e na redação deste README. O código foi revisto e testado por mim.
