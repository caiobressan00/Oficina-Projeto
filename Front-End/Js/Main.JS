document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();

  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if(user === "admin" && pass === "1234"){
    alert("Bem-vindo, administrador!");
    window.location.href = "dashboard.html";
  } else if(user === "mecanico" && pass === "1234"){
    alert("Bem-vindo, equipe!");
    window.location.href = "dashboard.html";
  } else {
    alert("Usuário ou senha incorretos!");
  }
});

document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();

  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  // Pega os usuários cadastrados
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const usuarioEncontrado = usuarios.find(u => u.usuario === user && u.senha === pass);

  if(usuarioEncontrado){
    alert(`Bem-vindo, ${usuarioEncontrado.tipo === "admin" ? "Administrador" : "Equipe"}!`);
    window.location.href = "dashboard.html";
  } else {
    alert("Usuário ou senha incorretos!");
  }
});
