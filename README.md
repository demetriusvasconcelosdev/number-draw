# Sorteador de números

Draw bounded random integers with an optional no-repeat rule.

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000.

## Project structure

The domain implements bounded sampling with an injectable source of randomness. The application translates input values and app.js presents the result.

## Verification

Run `node --test tests/*.test.mjs`.

<!-- fluxo -->
## Fluxo da aplicação

Defina a quantidade e os limites do intervalo. Com **Não repetir** marcado, os três números do exemplo são distintos. O resultado muda a cada sorteio.

**1. Configuração do sorteio**

![Configuração do sorteio](docs/fluxo/1.png)

**2. Três números sorteados sem repetição**

![Três números sorteados sem repetição](docs/fluxo/2.png)
<!-- /fluxo -->
