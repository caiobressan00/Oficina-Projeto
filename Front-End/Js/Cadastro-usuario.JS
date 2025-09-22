const formCadastro = document.getElementById("cadastroForm");

formCadastro.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;
  const tipo = document.getElementById("tipo").value;

  // Simulação: salvar no localStorage
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  usuarios.push({ nome, email, usuario, senha, tipo });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  alert("Usuário cadastrado com sucesso! ✅");
  window.location.href = "index.html"; // volta pro login
});
