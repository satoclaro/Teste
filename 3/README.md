# Histórico de Locais — Card & Visualização (GPS + Online)

Este pacote contém a aplicação web auto-contida (`index.html`) com **Card de Visualização**, captura de localização por GPS, fallback de **registro manual de coordenadas**, envio `POST` em JSON para o endpoint do **Google Apps Script** com suporte a fallback `no-cors` / `sendBeacon` e backup local via `localStorage` / exportação JSON.

## Endpoint configurado

- **URL do Web App (Google Apps Script):** `https://script.google.com/macros/s/AKfycbyzQEKK6Mv0A5EH0UFy07xNMR-x0fDPw8WqHCLsTK_NlP7XNKHGiEl_uf3Tf4W5lCZatg/exec`

## Arquivos incluídos

- `index.html`: Página em HTML, CSS e JavaScript puro com envio compatível com Google Apps Script.
- `README.md`: Documentação de uso, teste e configuração.

## Como testar e verificar na planilha

1. Publique o script `doPost(e)` no Google Apps Script como **Aplicação web** com **Qualquer pessoa** em *Quem pode acessar*.
2. Abra o `index.html` e toque em **Testar envio de teste** ou **Salvar local agora**.
3. Caso o navegador bloqueie a leitura da resposta do `fetch()` por CORS entre domínios, o envio via `sendBeacon` / `no-cors` dispara o `POST` para a planilha; confira os registros na sua folha do Google Sheets.

## Versão

- Versão 1.11 — Atualizado em 15/12/2026 01:18. Botões com efeito Specular Button (React Bits) adaptado para CSS/JS puro: vidro com brilho de borda que segue o cursor/toque, sem biblioteca.
