// 7vendayChallenge-D4 — Lógica en navegador
(function () {
  const minimo = 0;
  const maximo = 10;

  let numeroSecreto = Math.floor(Math.random() * (maximo - minimo + 1) + minimo);
  let intentos = 3;
  let terminado = false;

  const $entrada = document.getElementById('entrada');
  const $btnIntentar = document.getElementById('btnIntentar');
  const $btnReiniciar = document.getElementById('btnReiniciar');
  const $estado = document.getElementById('estado');
  const $restantes = document.getElementById('intentosRestantes');

  function actualizarRestantes() {
    $restantes.textContent = `Intentos restantes: ${intentos}`;
  }

  function finalizar(mensaje) {
    $estado.textContent = mensaje;
    terminado = true;
    $btnIntentar.disabled = true;
    $entrada.disabled = true;
  }

  function reiniciar() {
    numeroSecreto = Math.floor(Math.random() * (maximo - minimo + 1) + minimo);
    intentos = 3;
    terminado = false;
    $estado.textContent = '';
    $entrada.value = '';
    $btnIntentar.disabled = false;
    $entrada.disabled = false;
    actualizarRestantes();
    $entrada.focus();
  }

  function intentar() {
    if (terminado) return;

    const valor = Number($entrada.value);
    if (Number.isNaN(valor) || valor < minimo || valor > maximo) {
      $estado.textContent = `Ingresa un número válido entre ${minimo} y ${maximo}.`;
      return;
    }

    if (valor === numeroSecreto) {
      finalizar('🎉 ¡Felicidades! Adivinaste el número secreto.');
      return;
    }

    intentos -= 1;
    if (intentos > 0) {
      $estado.textContent = valor < numeroSecreto
        ? '❌ No es correcto. Pista: el número es mayor.'
        : '❌ No es correcto. Pista: el número es menor.';
      actualizarRestantes();
      $entrada.select();
    } else {
      finalizar(`😢 Se acabaron los intentos. El número era: ${numeroSecreto}`);
    }
  }

  $btnIntentar.addEventListener('click', intentar);
  $btnReiniciar.addEventListener('click', reiniciar);
  $entrada.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') intentar();
  });

  actualizarRestantes();
  $entrada.focus();
})();
