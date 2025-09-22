const formCarro = document.getElementById("formCarro");
const listaCarros = document.getElementById("listaCarros");

formCarro.addEventListener("submit", (e) => {
  e.preventDefault();

  const placa = document.getElementById("placa").value;
  const modelo = document.getElementById("modelo").value;
  const dono = document.getElementById("dono").value;
  const servico = document.getElementById("servico").value;

  // Criar item de carro
  const li = document.createElement("li");
  li.innerHTML = `
    <span><strong>${placa}</strong> - ${modelo} | Dono: ${dono} | Serviço: ${servico}</span>
    <button class="btn-entregue">Entregue</button>
  `;

  // Função do botão entregue
  li.querySelector(".btn-entregue").addEventListener("click", () => {
    alert(`Carro ${placa} marcado como entregue ✅`);
    li.remove();
    // depois vamos salvar em "carros entregues"
  });

  listaCarros.appendChild(li);

  // Limpar formulário
  formCarro.reset();
});
