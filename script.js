function abrirReceita(event) {
  event.preventDefault();

  document.getElementById("receita-chocolate").style.display = "flex";
}

function fecharReceita() {
  document.getElementById("receita-chocolate").style.display = "none";
}