# Histórico de Locais — Card & Visualização (GPS + Online)

Este pacote contém uma aplicação web auto-contida (`index.html`) com **Card de Visualização**, captura de localização por GPS, fallback de **registo manual de coordenadas** quando a geolocalização é bloqueada pelo contentor/navegador e envio `POST` em JSON para um endpoint online quando configurado.

## Arquivos incluídos

- `index.html`: Página em HTML, CSS e JavaScript puro com card de visualização e alternativa manual.
- `README.md`: Documentação de utilização, teste e configuração.

## Como testar cada atualização

1. Extraia o arquivo ZIP e abra o `index.html` diretamente no navegador (ou suba para sua hospedagem HTTPS).
2. Teste o botão **Salvar local agora** com nome/observação preenchido e também em branco.
3. Confira se o **Card de Visualização** atualiza com os dados, coordenadas e link do **Google Maps**, e teste o botão **Ver no card** em itens antigos do histórico.
4. Caso a geolocalização esteja bloqueada por `permissions policy` no ambiente de teste, preencha latitude/longitude na seção **Registo manual de coordenadas** e clique em **Salvar coordenadas manuais**.
5. Se configurar um webhook/endpoint online, use **Testar envio de teste** e **Exportar JSON** para conferir o formato dos dados.

## Versão

- Versão 1.3 — Atualizado em 09/12/2026 15:20.
