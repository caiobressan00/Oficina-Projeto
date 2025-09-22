const form = document.getElementById("horasForm");
const lista = document.getElementById("listaHoras");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const entrada = document.getElementById("entrada").value;
  const saida = document.getElementById("saida").value;

  if (entrada && saida) {
    const li = document.createElement("li");
    li.textContent = `Entrada: ${entrada} | Saída: ${saida}`;
    lista.appendChild(li);

    // Limpar inputs
    form.reset();
  }
});
