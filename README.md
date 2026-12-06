# Green Beret Mobile Prototype (HTML5 / Canvas)

Protótipo de jogo de ação 2D *run-and-gun* inspirado no clássico de arcade **Green Beret / Rush'n Attack (1985)**, projetado para rodar e ser editado diretamente no celular (Android/iOS) ou no navegador de desktop.

---

## 📁 Estrutura do Projeto

- `index.html` — Código completo do jogo (HTML5 Canvas, CSS responsivo e lógica em JavaScript puro, sem dependências externas).
- `README.md` — Documentação, guia de controles, design do jogo e instruções para edição no celular.

---

## 📱 Como Rodar e Editar no Celular

1. Extraia o arquivo `.zip` em uma pasta do seu aparelho.
2. Abra o arquivo `index.html` diretamente no navegador (Chrome, Safari, Firefox) — **vire o celular na horizontal (modo paisagem)** para melhor experiência.
3. Para editar o código no próprio celular, abra `index.html` em um editor de código mobile como:
   - **Android:** *Acode*, *Spck Editor* ou *QuickEdit*
   - **iOS:** *Koder* ou *Textastic*

---

## 🎮 Controles

### Tela Touch (Mobile)
- **`◀` / `▶`**: Mover para esquerda e direita
- **`▲` / `▼`**: Subir e descer escadas / **`▼`** no chão para agachar e desviar de tiros altos
- **`A`**: Pular (também permite saltar da escada)
- **`🗡️`**: Ataque de faca (corpo a corpo)
- **`🚀`**: Disparar Bazuca (arma especial com munição limitada)

### Teclado (Opcional / Desktop)
- **Setas ou `W A S D`**: Movimentação, agachar e escadas
- **`Espaço` ou `Z`**: Pular
- **`X` ou `J`**: Faca
- **`C` ou `K`**: Bazuca

---

## 👾 Design e Mecânicas Implementadas

- **Resolução Retrô (480x270):** Escalonada automaticamente para telas modernas mantendo pixel art nítida (`image-rendering: pixelated`).
- **Inimigos:**
  - **Soldado Azul (Corredor):** Avança diretamente em direção ao jogador.
  - **Soldado Vermelho (Atirador):** Mantém distância e dispara projéteis altos (exige agachar ou pular).
  - **Soldado Branco (Portador):** Ao ser derrotado, deixa cair uma caixa de munição (+3 cargas de Bazuca).
- **Verticalidade:** Plataformas elevadas (*one-way*, atravessáveis de baixo para cima) e escadas funcionais.
- **Feedback Visual:** *Screen shake* nos impactos e sistema de partículas para explosões, golpes e coleta de itens.

---

## 🚀 Próximas Ideias de Expansão

- Substituir os retângulos coloridos por sprites em pixel art (`16x32`) usando `ctx.drawImage()`.
- Adicionar efeitos sonoros chiptune gerados via código com `AudioContext` (Web Audio API).
- Criar um evento de alarme e chefe/onda final ao atingir o fim da fase (`cameraX > 2800`).
