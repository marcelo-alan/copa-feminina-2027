// Formulário de palpite: valida e mostra o resumo na própria página
(function () {
  const form = document.getElementById("form-palpite");
  const saida = document.getElementById("resultado-palpite");
  if (!form || !saida) return;

  const jogos = [
    { rotulo: "24/06 · Maracanã", campo: 1 },
    { rotulo: "29/06 · Arena Itaquera", campo: 2 },
    { rotulo: "04/07 · Estádio Nacional", campo: 3 }
  ];

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const nome = form.elements["nome"].value.trim();
    const linhas = [];
    jogos.forEach(function (j) {
      const b = form.elements["gols_brasil_" + j.campo].value;
      const a = form.elements["gols_adversaria_" + j.campo].value;
      if (b !== "" && a !== "") {
        linhas.push(j.rotulo + ": Brasil " + b + " x " + a + " adversária");
      }
    });

    saida.replaceChildren();
    const titulo = document.createElement("strong");
    titulo.textContent = "Palpite recebido, " + nome + "!";
    saida.append(titulo);

    if (linhas.length === 0) {
      const p = document.createElement("p");
      p.textContent = "Você não preencheu nenhum placar. Preencha os dois campos de um jogo para registrar o palpite.";
      saida.append(p);
    } else {
      const ul = document.createElement("ul");
      linhas.forEach(function (t) {
        const li = document.createElement("li");
        li.textContent = t;
        ul.append(li);
      });
      saida.append(ul);
    }
    saida.hidden = false;
    saida.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
})();