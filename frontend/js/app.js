const API = 'http://localhost:3001/api';
let token = localStorage.getItem('token');
let nomeUsuario = localStorage.getItem('nomeUsuario');
let emailUsuario = localStorage.getItem('emailUsuario');

function mostrarMsg(texto, tipo = 'ok') {
  const el = document.getElementById('msg');
  el.textContent = texto;
  el.className = tipo;
  el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 3000);
}

function authHeader() {
  return { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` };
}

function atualizarNav() {
  const nav = document.getElementById('nav-links');
  if (token) {
    nav.innerHTML = `
      <a href="produtos.html"><button>Produtos</button></a>
      <a href="vendas.html"><button>Vendas</button></a>
      <a href="minha-conta.html"><button>👤 ${nomeUsuario}</button></a>
      <button id="btn-logout" onclick="logout()">Sair</button>`;
  } else {
    nav.innerHTML = `
      <a href="index.html"><button>Login</button></a>
      <a href="index.html"><button>Cadastrar</button></a>`;
  }
}

function logout() {
  localStorage.clear();
  token = null; nomeUsuario = null; emailUsuario = null;
  window.location.href = 'index.html';
}

function protegerPagina() {
  if (!token) window.location.href = 'index.html';
}
