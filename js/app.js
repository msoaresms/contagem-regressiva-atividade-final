const BACKEND_URL = 'http://localhost:3000/api/evento';
let targetTimestamp = null;
let countdownInterval = null;

async function obterDataDoEvento() {
  try {
    const response = await fetch(BACKEND_URL);
    if (!response.ok) {
      throw new Error();
    }
    const data = await response.json();
    targetTimestamp = new Date(data.evento).getTime();
    iniciarContagem();
  } catch (error) {
    document.getElementById('offline-warning').style.display = 'block';
    const tempoFalso = new Date();
    tempoFalso.setSeconds(tempoFalso.getSeconds() + 5);
    targetTimestamp = tempoFalso.getTime();
    iniciarContagem();
  }
}

function iniciarContagem() {
  if (countdownInterval) {
    clearInterval(countdownInterval);
  }
  function atualizar() {
    const agora = new Date().getTime();
    const diferenca = targetTimestamp - agora;
    if (diferenca <= 0) {
      renderizarCampos(0, 0, 0, 0);
      aplicarEstiloFinalizado(true);
      clearInterval(countdownInterval);
    } else {
      const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
      const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);
      renderizarCampos(dias, horas, minutos, segundos);
      aplicarEstiloFinalizado(false);
    }
  }
  atualizar();
  countdownInterval = setInterval(atualizar, 1000);
}

function renderizarCampos(d, h, m, s) {
  document.getElementById('display-dias').innerText = d;
  document.getElementById('display-horas').innerText = h;
  document.getElementById('display-minutos').innerText = m;
  document.getElementById('display-segundos').innerText = s;
}

function aplicarEstiloFinalizado(ativar) {
  const caixasNumericas = document.querySelectorAll('.countdown-num-box');
  caixasNumericas.forEach(box => {
    if (ativar) {
      box.classList.add('finished');
    } else {
      box.classList.remove('finished');
    }
  });
}

window.onload = obterDataDoEvento;
