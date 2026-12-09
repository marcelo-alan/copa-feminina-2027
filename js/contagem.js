// Contagem regressiva até a abertura: 24/06/2027 (horário de Brasília)
(function () {
  const alvo = new Date("2027-06-24T00:00:00-03:00");
  const elDias = document.getElementById("dias");
  const elHoras = document.getElementById("horas");
  const elMinutos = document.getElementById("minutos");
  const titulo = document.getElementById("titulo-contagem");
  if (!elDias || !elHoras || !elMinutos) return;

  function dois(n) { return String(n).padStart(2, "0"); }

  function atualizar() {
    const falta = alvo - new Date();
    if (falta <= 0) {
      elDias.textContent = "000";
      elHoras.textContent = "00";
      elMinutos.textContent = "00";
      if (titulo) titulo.textContent = "A Copa começou!";
      clearInterval(timer);
      return;
    }
    const totalMin = Math.floor(falta / 60000);
    elDias.textContent = String(Math.floor(totalMin / 1440)).padStart(3, "0");
    elHoras.textContent = dois(Math.floor((totalMin % 1440) / 60));
    elMinutos.textContent = dois(totalMin % 60);
  }

  const timer = setInterval(atualizar, 15000);
  atualizar();
})();