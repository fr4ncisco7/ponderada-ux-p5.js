
# Ponderada de UX com P5.js

**Nome:** Francisco de Araujo Ferreira Filho

## Referência Artística
* **Pintor:** Max Bill (1908–1994) - Expoente da Bauhaus e do Design Concreto.
* **Obra:** *Pythagoräisches Dreieck im Quadrat II* (1982).

---

## Comparação Visual

| Obra Original | Recriação com p5.js |
| :---: | :---: |
| <img src="imageOriginal.png" width="300" alt="Obra Original"> | <img src="imageComP5.png" width="300" alt="Recriação p5.js"> |

---

## Interatividade
Para além da representação estática, foi adicionada uma camada de interação de UX simples:

* **Mecanismo:** Ao clicar e segurar o mouse na tela, a tela faz um efeito de vibrar e inverte as cores.
* **Efeitos:**
    1. **Tremor (Vibração):** Utiliza a função `translate()` combinada com `random()` para fazer a tela vibrar aleatoriamente entre -5 e 5 pixels.
    2. **Inversão Cromática:** Aplica o filtro `filter(INVERT)`, transformando as cores sólidas da obra em seus negativos (tons neon), alterando drasticamente a percepção visual do polígono.

---