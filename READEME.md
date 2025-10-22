# Modificador de Títulos de Tabela - SIGOP

Esta é uma extensão simples para o Google Chrome criada para melhorar a legibilidade e a usabilidade da página de Estatísticas do Sistema de Gestão Operacional (SIGOP) da PMMG.

## O Problema

A página de estatísticas do SIGOP, embora funcional, renderiza diversas tabelas de dados com cabeçalhos de coluna vazios (especificamente, a segunda coluna `<th>` que deveria descrever os dados). Além disso, ao comparar períodos, os cabeçalhos dos anos são exibidos como ícones genéricos.

Isso obriga o usuário a adivinhar o contexto de cada tabela com base no campo de filtro acima dela.

## A Solução

Esta extensão utiliza um **Content Script** para "vigiar" a página de estatísticas e aplicar modificações no frontend em tempo real, assim que os elementos são carregados.

### Funcionalidades Principais

1.  **Renomeação de Cabeçalhos de Ano:**
    * Substitui os spans genéricos `rel="1"` e `rel="2"` pelos anos correspondentes (atualmente "2024" e "2025").

2.  **Preenchimento de Cabeçalhos de Tabela:**
    * A extensão identifica cada "card" de tabela com base no texto do seu `placeholder` de filtro (ex: "Setor", "Município", "Natureza(s) do registro").
    * Ela então injeta um título descritivo no cabeçalho `<th>` vazio correspondente daquela tabela.

**Exemplos de Mapeamento:**
* `placeholder="Setor"` → Título da Tabela: `PELOTÃO`
* `placeholder="Companhia / Pelotão de Ind"` → Título da Tabela: `CIA PM`
* `placeholder="Natureza(s) do registro"` → Título da Tabela: `NATUREZA PRINCIPAL`
* ...e muitos outros (veja o objeto `headerMappings` no `script.js` para a lista completa).

## Como Instalar (Uso Local)

Como esta extensão não está na Chrome Web Store, ela precisa ser carregada manualmente no modo de desenvolvedor.

1.  Abra o Google Chrome e digite `chrome://extensions` na barra de endereços.
2.  No canto superior direito, ative o **"Modo de desenvolvedor"**.
3.  No canto superior esquerdo, clique no botão **"Carregar sem compactação"**.
4.  Na janela que abrir, selecione a pasta onde este projeto está salvo (ex: `E:\Projetos\MinhaExtensaoSiGOp`).
5.  A extensão aparecerá no seu painel e estará pronta para uso.

## Como Funciona (Técnico)

* **`manifest.json`**: Define as permissões e informa ao Chrome para injetar o `script.js` em qualquer URL que corresponda a `https://intranet.policiamilitar.mg.gov.br/lite/estatisticas/web/*`.
* **`script.js`**:
    * Utiliza um `MutationObserver` para monitorar mudanças no DOM da página. Isso é necessário porque o SIGOP usa Angular e carrega o conteúdo dinamicamente.
    * Quando novas tabelas são adicionadas à página, o observer dispara a função `applyModifications()`.
    * Esta função procura pelos spans de ano e pelos `placeholders` definidos no mapa `headerMappings` e aplica as alterações de texto.

## Como Contribuir ou Personalizar

Para adicionar ou alterar um mapeamento de cabeçalho, basta editar o objeto `headerMappings` no arquivo `script.js`.

```javascript
const headerMappings = {
  // "Texto do Placeholder": "NOVO TÍTULO DO CABEÇALHO",
  "Setor": "PELOTÃO",
  "Novo Placeholder": "MEU NOVO TÍTULO"
};