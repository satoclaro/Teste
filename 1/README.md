# Portal Configurar Aparelhos (TV & Internet Fixa)

Aplicação web estática em arquivo único (`index.html`) desenvolvida para consulta rápida de equipamentos de TV (TV Box, Decodificadores e Controles Remotos) e Internet Fixa (Modems Wi-Fi e Extensores Wi-Fi Mesh), incluindo o guia **Como ver os aplicativos na TV** e o componente **Stepper** interativo inspirado no React Bits.

## Recursos Principais

- **3 Catálogos Integrados:**
  - **Aplicativos na TV:** Modelos compatíveis com Netflix, Disney+, Max, Prime Video, Globoplay e YouTube.
  - **Equipamentos de TV:** Decodificadores 4K/HD e Controles Remotos por fabricante.
  - **Internet Fixa:** Modems Wi-Fi (DOCSIS / GPON) e nós Wi-Fi Mesh.
- **Componente Stepper Interativo:**
  - Indicadores configuráveis em tempo real (**Números**, **Pontos** ou **Barras**).
  - Alternância de orientação (**Horizontal** ou **Vertical**).
  - Simulador visual sincronizado com cada etapa (Tela de TV ou Painel de LEDs do Roteador).
- **Utilitários Rápidos:**
  - Tema escuro padrão (`#0d0f14`) com alternância para tema claro.
  - Controles de acessibilidade para tamanho de fonte (`A-`, `100%`, `A+`).
  - Botões de cópia com 1 toque para IP de acesso (`http://192.168.0.1`), dicas de controle e URLs de referência.
  - Zero dependências externas — pronto para GitHub Pages, Cloudflare Pages ou execução local.

## Estrutura do Pacote

- `index.html` — Código-fonte completo (HTML5, CSS3 e JavaScript puro).
- `README.md` — Documentação do projeto.

## Como Publicar no GitHub Pages

1. Crie ou acesse seu repositório no GitHub.
2. Envie os arquivos `index.html` e `README.md` para a branch `main`.
3. Em **Settings > Pages**, selecione a branch `main` e a pasta `/ (root)`.
4. Aguarde alguns instantes e acesse a URL gerada pelo GitHub Pages.

---

**Versão:** 1.6
