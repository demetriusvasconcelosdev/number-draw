# Sorteador de números

Draw bounded random integers with an optional no-repeat rule.

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000.

## Project structure

The domain implements bounded sampling with an injectable source of randomness. The application translates input values and app.js presents the result.

## Verification

Run `node --test tests/*.test.mjs`.
