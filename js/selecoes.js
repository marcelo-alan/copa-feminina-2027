// Cards, filtro por confederação e busca por nome
(function () {
  const lista = document.getElementById("lista-selecoes");
  const total = document.getElementById("total-selecoes");
  const busca = document.getElementById("busca");
  const chips = document.querySelectorAll(".chip[data-confederacao]");
  if (!lista) return;

  let selecoes = [];
  let confederacao = "todas";
  let termo = "";

  // Remove acentos e ignora maiúsculas ("colombia" encontra "Colômbia")
  function normalizar(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function criarCard(s) {
    const li = document.createElement("li");
    li.className = "selecao";

    const sigla = document.createElement("div");
    sigla.className = "selecao__sigla";
    sigla.textContent = s.sigla;
    sigla.setAttribute("aria-hidden", "true");

    const nome = document.createElement("h3");
    nome.textContent = s.nome;

    const info = document.createElement("p");
    const partes = [s.confederacao];
    if (s.ranking) partes.push("ranking da FIFA: " + s.ranking + "º");
    if (s.observacao) partes.push(s.observacao);
    info.textContent = partes.join(" · ");

    li.append(sigla, nome, info);
    return li;
  }

  function desenhar() {
    const filtradas = selecoes.filter(function (s) {
      const okConf = confederacao === "todas" || s.confederacao === confederacao;
      const okNome = normalizar(s.nome).includes(termo);
      return okConf && okNome;
    });

    lista.replaceChildren();
    if (filtradas.length === 0) {
      const vazio = document.createElement("li");
      vazio.className = "selecao selecao--aviso";
      vazio.textContent = "Nenhuma seleção encontrada. Tente outro nome ou outra confederação.";
      lista.append(vazio);
    } else {
      filtradas.forEach(function (s) { lista.append(criarCard(s)); });
    }
    total.textContent = filtradas.length;
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      confederacao = chip.dataset.confederacao;
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      desenhar();
    });
  });

  busca.addEventListener("input", function () {
    termo = normalizar(busca.value.trim());
    desenhar();
  });

  fetch("../dados/selecoes.json")
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (dados) {
      selecoes = dados.selecoes;
      desenhar();
    })
    .catch(function () {
      lista.replaceChildren();
      const erro = document.createElement("li");
      erro.className = "selecao selecao--aviso";
      erro.textContent = "Não foi possível carregar as seleções. Abra o site com o Live Server (não direto pelo arquivo).";
      lista.append(erro);
      total.textContent = "0";
    });
})();