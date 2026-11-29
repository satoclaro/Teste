# LinkVault — Mural Público de Links (Zero Configuração)

Página web de arquivo único (`index.html`) pronta para uso imediato. Qualquer link arquivado a partir de qualquer **celular, PC ou navegador** é salvo diretamente na nuvem pública e aparece **automaticamente para qualquer outra pessoa** que abrir a página — sem cadastro, sem senhas e sem precisar configurar chaves de API.

---

## Como Funciona

- **Zero Processo para Visitantes e Usuários:** Basta abrir a página (`index.html` hospedado), colar o link e clicar em **🚀 Arquivar e Publicar para Todos**.
- **Visível em Qualquer Aparelho:** O armazenamento em nuvem já vem pré-ativado no código. Quando você salva no celular, o link aparece na hora no PC e no celular de qualquer outra pessoa que acessar o mesmo endereço.
- **Atualização Automática:** A página verifica novos links a cada 15 segundos e também possui botão manual **🔄 Atualizar**.

---

## Como Publicar Online (GitHub Pages)

1. Suba os arquivos `index.html` e `README.md` para o seu repositório no GitHub (substituindo os arquivos antigos, se houver).
2. Abra a URL do seu GitHub Pages (ex: `https://seu-usuario.github.io/seu-repositorio/`).
3. Compartilhe esse mesmo endereço com qualquer pessoa. Todos verão exatamente os mesmos links em tempo real.

---

## Dica Opcional: Criar Seu Próprio Mural Exclusivo

O código já vem funcionando imediatamente com um identificador padrão. Caso queira isolar sua lista para que apenas quem tiver o endereço da sua página veja e publique nela, abra o `index.html` e altere o texto da linha:

```javascript
const PUBLIC_BUCKET_ID = 'linkvault_public_board_2026_v2';
```

Para qualquer nome único de sua escolha (por exemplo: `'meu_arquivo_links_998877'`).

---

**Versão:** 2.0.0  
**Data:** 28/11/2026
