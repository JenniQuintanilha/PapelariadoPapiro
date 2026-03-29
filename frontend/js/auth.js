document.addEventListener('DOMContentLoaded', () => {

document.getElementById('form-cadastro-user')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('cu-email').value;
  try {
    const res = await fetch(`${API}/auth/cadastro`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome:  document.getElementById('cu-nome').value,
        email,
        senha: document.getElementById('cu-senha').value,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      mostrarMsg('Conta criada! Faça login.');
      e.target.reset();
      document.getElementById('login-email').value = email;
      document.getElementById('page-cadastro-user').classList.remove('active');
      document.getElementById('page-login').classList.add('active');
    } else {
      mostrarMsg(data.erro || 'Erro ao cadastrar.', 'err');
    }
  } catch {
    mostrarMsg('Servidor offline. Verifique se o backend está rodando.', 'err');
  }
});

document.getElementById('form-login')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: document.getElementById('login-email').value,
        senha: document.getElementById('login-senha').value,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      token = data.token;
      nomeUsuario = data.nome.replace(/[<>"'&]/g, '');
      emailUsuario = document.getElementById('login-email').value.replace(/[<>"'&]/g, '');
      localStorage.setItem('token', token);
      localStorage.setItem('nomeUsuario', nomeUsuario);
      localStorage.setItem('emailUsuario', emailUsuario);
      window.location.href = 'produtos.html';
    } else {
      mostrarMsg(data.erro || 'Email ou senha inválidos.', 'err');
    }
  } catch {
    mostrarMsg('Servidor offline. Verifique se o backend está rodando na porta 3001.', 'err');
  }
});

}); // DOMContentLoaded
