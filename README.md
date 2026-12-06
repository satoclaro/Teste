# Sato - Site

Site de página única com as seções **Games, Galeria, Timão, Trabalho, Download, Links, ADM e Contato**.

**Versão atual:** 1.0 - 06/12/2026 19:56

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura e conteúdo das seções (em blocos) |
| `style.css` | Visual (tema escuro, responsivo) |
| `script.js` | Carrosséis, links, ADM e contato |
| `README.md` | Este arquivo |

## Como usar

Abra o `index.html` no navegador, ou publique os arquivos no GitHub Pages, Vercel ou Cloudflare Workers.

## Seções

- **Games:** Arcade, Nintendo, Super Nes, Mega Drive, Emuladores, Roms
- **Galeria:** bloco inicial para suas imagens
- **Timão:** História, Títulos, Fotos, Wallpaper
- **Trabalho:** Claro Estoque, Claro Estoque 2, Equipamentos, Tivit
- **Download:** Games, Trabalho, Fotos, Wallpaper
- **Links:** os 13 links do projeto
- **ADM:** acesso por senha; permite adicionar e remover links
- **Contato:** formulário por e-mail e links online

## Carrossel

Cada seção tem um carrossel com 6 imagens em ordem aleatória, sorteadas a cada vez que a página é aberta ou recarregada. As imagens vêm do `picsum.photos` (precisa de internet). Sem conexão, aparece um degradê no lugar.

## ADM

A senha fica no topo do `script.js` (`ADM_PASSWORD`). Os links adicionados no ADM ficam salvos no navegador (localStorage).

> **Aviso:** como o site é estático, a senha fica visível no código. Ela serve para esconder a área de quem navega, mas não protege dados sensíveis.

## Contato

Para o formulário funcionar, defina o seu e-mail em `CONTACT_EMAIL` no `script.js`.

## Rodapé e versão

O rodapé é fixo e fica no final do `index.html`, no formato `Fernando Sato - Versão X.Y - DD/MM/AAAA HH:MM`. A cada atualização feita, a versão, a data e a hora são atualizadas aqui e no changelog abaixo.

## Changelog

| Versão | Data e hora | Alterações |
|---|---|---|
| 1.0 | 06/12/2026 19:56 | Versão inicial: 8 seções, carrosséis aleatórios, ADM com senha, rodapé fixo e README |
