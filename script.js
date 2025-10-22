/*
  VERSÃO 3: Usando MutationObserver + Mapeamento de Placeholders
  
  - Mantém a lógica dos spans de ano (rel=1 e rel=2).
  - Adiciona um mapeamento de 'placeholder' para 'texto do cabeçalho'.
  - O "vigia" (MutationObserver) continua o mesmo.
*/

// 1. A função que faz as modificações
const applyModifications = () => {

  // --- ALVO 1: Spans de Ano (com rel="1" e rel="2") ---
  // Isso já está funcionando, vamos manter.
  const spansRel1 = document.querySelectorAll('span[rel="1"].periodo');
  spansRel1.forEach(span => {
    if (span.textContent !== '2024') {
      span.textContent = '2024';
      span.classList.remove('ic', 'ca', 'periodo');
      span.removeAttribute('rel');
    }
  });

  const spansRel2 = document.querySelectorAll('span[rel="2"].periodo');
  spansRel2.forEach(span => {
    if (span.textContent !== '2025') {
      span.textContent = '2025';
      span.classList.remove('ic', 'ca', 'periodo');
      span.removeAttribute('rel');
    }
  });

  // --- ALVO 2: Mapeamento de Cabeçalhos da Tabela ---
  // Aqui está a nova lógica.
  // Mapeia o texto do placeholder para o texto do cabeçalho desejado.
  const headerMappings = {
    "Natureza(s) do registro": "NATUREZA PRINCIPAL",
    "Município": "MUNICÍPIO",
    "Bairro": "BAIRRO",
    "Companhia / Pelotão de Ind": "CIA PM",
    "Setor": "PELOTÃO",
    "Subsetor": "SUBSETOR",
    "Dia da Semana": "DIA DA SEMANA",
    "Faixa-hora 1h": "FAIXA 1H",
    "Prisão": "TIPO PRISÃO",
    "Faixa etária": "FAIXA ETÁRIA",
    "Sexo": "SEXO",
    "Tipo de envolvimento": "TIPO ENVOLVIMENTO",
    "Natureza do envolvido": "NATUREZA DO ENVOLVIDO",
    "Relação vítima - autor": "RELAÇÃO VÍTIMA - AUTOR",
    "Meio Utilizado": "MEIO UTILIZADO",
    "Causa Presumida": "CAUSA PRESUMIDA",
    "Tentado / Consumado": "TENTADO / CONSUMADO",
    "Complemento da Natureza / Alvo do evento": "COMPLEMENTO NATUREZA / ALVO EVENTO",
    "Faixa-hora 6h": "FAIXA 6H",
    "Mês": "MÊS",
    "Dia do mês": "DIA DO MÊS",
    "Situação": "SITUAÇÃO",
    "Tipo": "TIPO",
    "Marca": "MARCA",
    "Modelo": "MODELO",
    "Cor": "COR",
    "Motivo da apreensão": "MOTIVO APREENSÃO",
    "Categoria": "CATEGORIA",
    "Espécie": "ESPÉCIE",
    "Local imediato": "LOCAL IMEDIATO",
    "Tipo de local": "TIPO DE LOCAL",
    "Serviços": "SERVIÇOS",
    "Naturezas de origem das chamadas": "NATUREZAS ORIGEM CHAMADAS"
  };

  // Itera sobre cada entrada no mapeamento
  for (const [placeholder, newText] of Object.entries(headerMappings)) {
    
    // 1. Encontra o input pelo placeholder
    // Usamos aspas duplas dentro de `[]` para lidar com os parênteses
    const inputElement = document.querySelector(`input[placeholder="${placeholder}"]`);
    
    if (inputElement) {
      // 2. Encontra o 'card' pai (app-dashboard-card-horizontal-bar)
      const parentCard = inputElement.closest('app-dashboard-card-horizontal-bar');
      
      if (parentCard) {
        // 3. Encontra o cabeçalho (th) dentro do card
        const header = parentCard.querySelector('table.t1 tr:first-child > th:nth-child(2)');
        
        // 4. Altera o texto APENAS se estiver vazio
        if (header && header.textContent === '') {
          header.textContent = newText;
        }
      }
    }
  }
};

// 2. O "Vigia" (MutationObserver)
// Esta parte não muda, continua perfeita.
const observer = new MutationObserver((mutationsList, observer) => {
  for(const mutation of mutationsList) {
    if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
      applyModifications();
    }
  }
});

// 3. Inicia o "Vigia"
observer.observe(document.body, { childList: true, subtree: true });

// 4. Roda a função uma vez no início
applyModifications();