const tamanho = 5;
const numNavios = 3;
let navios = [];
let acertos = 0;
let tentativas = 0;
let fimDeJogo = false;

const tabuleiro = document.getElementById("tabuleiro");
const mensagem = document.getElementById("mensagem");
const status = document.getElementById("status");
const botaoReiniciar = document.getElementById("reiniciar");

botaoReiniciar.addEventListener("click", reiniciarJogo);

// Criar tabuleiro (5x5)
function criarTabuleiro() {
  tabuleiro.innerHTML = ""; // limpa o tabuleiro
  for (let y = 0; y < tamanho; y++) {
    for (let x = 0; x < tamanho; x++) {
      const celula = document.createElement("div");
      celula.classList.add("celula");
      celula.dataset.x = x;
      celula.dataset.y = y;
      celula.addEventListener("click", aoClicarNaCelula);
      tabuleiro.appendChild(celula);
    }
  }
}

// Gera posições aleatórias únicas
function gerarNavios() {
  const posicoes = [];
  while (posicoes.length < numNavios) {
    const x = Math.floor(Math.random() * tamanho);
    const y = Math.floor(Math.random() * tamanho);
    if (!posicoes.some(p => p.x === x && p.y === y)) {
      posicoes.push({ x, y });
    }
  }
  return posicoes;
}

// Clique do jogador
function aoClicarNaCelula(event) {
  if (fimDeJogo) return;

  const celula = event.currentTarget;
  const x = parseInt(celula.dataset.x);
  const y = parseInt(celula.dataset.y);

  // Evita clicar na mesma célula duas vezes
  if (celula.classList.contains("acertou") || celula.classList.contains("errou")) {
    return;
  }

  tentativas++;

  const acertouNavio = navios.some(p => p.x === x && p.y === y);

  if (acertouNavio) {
    celula.classList.add("acertou");
    celula.textContent = "💥";
    acertos++;
  } else {
    celula.classList.add("errou");
    celula.textContent = "🌊";
  }

  atualizarStatus();

  if (acertos === numNavios) {
    mensagem.textContent = `Todos os navios foram afundados em ${tentativas} tentativas! 🎉`;
    fimDeJogo = true;
  }
}

// Atualiza os dados de status
function atualizarStatus() {
  const restantes = numNavios - acertos;
  status.textContent = `Navios restantes: ${restantes} | Tentativas: ${tentativas}`;
}

// Reinicia tudo
function reiniciarJogo() {
  acertos = 0;
  tentativas = 0;
  fimDeJogo = false;
  navios = gerarNavios();
  criarTabuleiro();
  atualizarStatus();
}

// Inicializar
navios = gerarNavios();
criarTabuleiro();
atualizarStatus();



// ==============================
// Testes Unitários no Console
// ==============================

// Testa se gerarNavios funciona corretamente
function testarGeracaoDeNavios() {
  const n = gerarNavios();

  // Teste 1 - quantidade correta
  console.log("Teste 1 - Quantidade correta:", n.length === numNavios);

  // Teste 2 - posições únicas
  const unicos = new Set(n.map(p => `${p.x},${p.y}`));
  console.log("Teste 2 - Sem repetições:", unicos.size === numNavios);

  // Teste 3 - dentro do tabuleiro
  const dentroDosLimites = n.every(p => p.x >= 0 && p.x < tamanho && p.y >= 0 && p.y < tamanho);
  console.log("Teste 3 - Dentro do tabuleiro:", dentroDosLimites);
}

// Testa clique em célula
function testarCliqueCelula() {
  reiniciarJogo(); // garante estado inicial
  const celula = tabuleiro.querySelector(".celula");
  
  celula.click(); // simula clique

  // Testa se a célula recebeu alguma classe
  const passou = celula.classList.contains("acertou") || celula.classList.contains("errou");
  console.log("Teste 4 - Clique marca célula:", passou);

  // Testa se tentativas aumentaram
  console.log("Teste 5 - Tentativas aumentaram:", tentativas === 1);
}

// Testa atualização de status
function testarAtualizacaoStatus() {
  reiniciarJogo();
  atualizarStatus();
  const esperado = `Navios restantes: ${numNavios} | Tentativas: 0`;
  console.log("Teste 6 - Status correto:", status.textContent === esperado);
}

// Testa reiniciar jogo
function testarReiniciarJogo() {
  reiniciarJogo();
  const reiniciou = (acertos === 0 && tentativas === 0 && !fimDeJogo && navios.length === numNavios);
  console.log("Teste 7 - Reinício funciona:", reiniciou);
}

// Executa todos os testes
function rodarTodosTestes() {
  testarGeracaoDeNavios();
  testarCliqueCelula();
  testarAtualizacaoStatus();
  testarReiniciarJogo();
}

rodarTodosTestes();
