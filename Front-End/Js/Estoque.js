const listaEstoque = document.getElementById("listaEstoque");
const formEstoque = document.getElementById("formEstoque");

// Carregar estoque salvo no navegador
let estoque = JSON.parse(localStorage.getItem("estoque")) || [
  { nome: "Filtro de Óleo", qtd: 10 },
  { nome: "Óleo de Motor", qtd: 20 },
  { nome: "Desengripante", qtd: 15 },
  { nome: "Solopan", qtd: 8 }
];

function salvarEstoque() {
  localStorage.setItem("estoque", JSON.stringify(estoque));
}

function renderEstoque() {
  listaEstoque.innerHTML = "";
  estoque.forEach((item, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${item.nome}</td>
      <td>${item.qtd}</td>
      <td>
        <button class="btn-add">➕</button>
        <button class="btn-remove">➖</button>
      </td>
    `;

    // Botão adicionar
    tr.querySelector(".btn-add").addEventListener("click", () => {
      estoque[index].qtd++;
      salvarEstoque();
      renderEstoque();
    });

    // Botão remover
    tr.querySelector(".btn-remove").addEventListener("click", () => {
      if (estoque[index].qtd > 0) {
        estoque[index].qtd--;
        salvarEstoque();
        renderEstoque();
      }
    });

    listaEstoque.appendChild(tr);
  });
}

// Formulário para adicionar novo item
formEstoque.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("itemNome").value;
  const qtd = parseInt(document.getElementById("itemQtd").value);

  estoque.push({ nome, qtd });
  salvarEstoque();
  renderEstoque();
  formEstoque.reset();
});

// Inicializa
renderEstoque();
