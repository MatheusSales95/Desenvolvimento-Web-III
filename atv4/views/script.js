// Elementos da página
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const resultDiv = document.getElementById('result');
const errorDiv = document.getElementById('error');
const loadingDiv = document.getElementById('loading');

// Função principal: busca o clima
async function buscarClima() {
  const cidade = cityInput.value.trim();

  // Validação para evitar buscas vazias
  if (!cidade) {
    mostrarErro('Por favor, digite o nome de uma cidade.');
    return;
  }

  // Esconde resultados anteriores e mostra carregamento
  esconderTodos();
  loadingDiv.classList.remove('hidden');

  try {
    const response = await fetch(`/weather?city=${encodeURIComponent(cidade)}`);
    const data = await response.json();

    loadingDiv.classList.add('hidden');

    if (!response.ok) {
      mostrarErro((data.error || 'Erro ao consultar o clima.'));
      return;
    }

    mostrarResultado(data);
  } catch (error) {
    loadingDiv.classList.add('hidden');
    mostrarErro('Erro de conexão. Verifique sua internet e tente novamente.');
  }
}

// Exibe os dados do clima na tela
function mostrarResultado(data) {
  resultDiv.innerHTML = `
    <h2>${data.cidade}, ${data.pais}</h2>
    <img src="https://openweathermap.org/img/wn/${data.icone}@4x.png" alt="${data.descricao}" />
    <div class="temperature">${data.temperatura}°C</div>
    <div class="description">${data.descricao}</div>
    <div class="info">
      <div class="info-item">
        <div class="label">🌡️ Sensação Térmica</div>
        <div class="value">${data.sensacao}°C</div>
      </div>
      <div class="info-item">
        <div class="label">💧 Umidade</div>
        <div class="value">${data.umidade}%</div>
      </div>
    </div>
  `;
  resultDiv.classList.remove('hidden');
}

// Exibe mensagens de erro
function mostrarErro(mensagem) {
  esconderTodos();
  errorDiv.textContent = mensagem;
  errorDiv.classList.remove('hidden');
}

// Esconde todos os blocos de resposta
function esconderTodos() {
  resultDiv.classList.add('hidden');
  errorDiv.classList.add('hidden');
  loadingDiv.classList.add('hidden');
}

// Eventos
searchBtn.addEventListener('click', buscarClima);

cityInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    buscarClima();
  }
});

// Foca no campo de entrada ao carregar a página
window.addEventListener('load', () => {
  cityInput.focus();
});
