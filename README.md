# LinkVault — Arquivador Universal de Links Web

Aplicação web leve, responsiva e de arquivo único (`index.html`) para salvar, organizar e compartilhar links de páginas web a partir de qualquer **celular (Android/iOS), PC ou navegador**, permitindo que **qualquer pessoa visualize** os links arquivados.

---

## Principais Recursos

- **Compatibilidade Universal:** Funciona em qualquer navegador moderno (Chrome, Safari, Edge, Firefox) no celular ou computador, sem necessidade de instalar aplicativos.
- **Compartilhamento Público Instantâneo (Sem Servidor):** Gera um link direto (`#data=...`) com todos os links compactados na própria URL. Qualquer pessoa que abrir o link visualiza e importa a coleção imediatamente.
- **Sincronização Global em Nuvem (Opcional e Gratuita):** Integração nativa com **JSONBin.io**. Ao configurar um `Bin ID` público, qualquer link salvo no celular aparece automaticamente no PC e para qualquer visitante que acessar a página via `?bin=SEU_BIN_ID`.
- **Produtividade Rápida:** Botão de colar da área de transferência (`📋 Colar`), detecção automática de favicon, busca instantânea, filtro por categorias e ordenação.
- **Backup Portátil:** Exportação e importação completa em formato `.json`.

---

## Como Hospedar para Qualquer Pessoa Acessar

Para que qualquer pessoa na internet possa abrir sua página de qualquer celular ou PC:

1. Crie um repositório público no **GitHub** (ex: `meus-links`).
2. Envie o arquivo `index.html` e este `README.md` para a raiz do repositório.
3. Acesse **Settings > Pages** no repositório, selecione a branch `main` (pasta `/root`) e clique em **Save**.
4. Em poucos segundos, sua página estará online em:
   `https://seu-usuario.github.io/meus-links/`

---

## Como Sincronizar Entre Celular, PC e Visitantes (Nuvem)

Por padrão, os links ficam salvos no armazenamento local do navegador (`localStorage`) e podem ser enviados a outras pessoas pelo botão **🔗 Compartilhar**.

Caso queira um **mural público em tempo real** atualizado de qualquer aparelho:

1. Crie uma conta gratuita em [jsonbin.io](https://jsonbin.io/).
2. Crie um novo **Bin** com o conteúdo inicial:
   ```json
   {
     "links": []
   }
   ```
3. Defina o Bin como **Public** (para que qualquer pessoa possa ler sem precisar de senha).
4. Na página **LinkVault**, clique em **☁️ Nuvem / Backup**, cole o **Bin ID** e sua **X-Master-Key** (apenas no seu aparelho de administração) e salve.
5. Compartilhe a URL no formato:
   `https://seu-usuario.github.io/meus-links/?bin=SEU_BIN_ID`
   Qualquer visitante abrirá a página já carregando todos os seus links em modo de visualização pública.

---

## Estrutura do Pacote

- `index.html`: Código-fonte completo (HTML5, CSS3 Dark Mode responsivo e JavaScript puro sem dependências externas).
- `README.md`: Guia de implantação, compartilhamento e sincronização.

---

**Versão:** 1.0.0  
**Data:** 28/11/2026
