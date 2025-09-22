const listaEntregues = document.getElementById("listaEntregues");
const formEntregue = document.getElementById("formEntregue");
const totalMes = document.getElementById("totalMes");

// Puxa entregues do navegador
let entregues = JSON.parse(localStorage.getItem("entregues")) || [];

function salvarEntregues() {
  localStorage.setItem("entregues", JSON.stringify(entregues));
}

function renderEntregues() {
  listaEntregues.innerHTML = "";

  let contadorMes = 0;
  const mesAtual = new Date().getMonth();
  const anoAtual = new Date().getFullYear();

  entregues.forEach((entrega) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${entrega.cliente}</td>
      <td>${entrega.carro}</td>
      <td>${entrega.data}</td>
    `;

    listaEntregues.appendChild(tr);

    // Conta só do mês atual
    const dataEntrega = new Date(entrega.data);
    if (dataEntrega.getMonth() === mesAtual && dataEntrega.getFullYear() === anoAtual) {
      contadorMes++;
    }
  });

  totalMes.textContent = contadorMes;
}

// Formulário
formEntregue.addEventListener("submit", (e) => {
  e.preventDefault();

  const cliente = document.getElementById("cliente").value;
  const carro = document.getElementById("carro").value;
  const data = new Date().toLocaleDateString("pt-BR");

  entregues.push({ cliente, carro, data });
  salvarEntregues();
  renderEntregues();

  formEntregue.reset();
});

// Inicializa
renderEntregues();
