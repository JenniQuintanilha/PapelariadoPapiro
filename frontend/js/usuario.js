async function carregarMinhasCompras() {
  document.getElementById('perfil-nome').textContent    = nomeUsuario;
  document.getElementById('perfil-email').textContent   = emailUsuario;
  document.getElementById('perfil-inicial').textContent = nomeUsuario ? nomeUsuario[0].toUpperCase() : '?';

  const tbody  = document.getElementById('tabela-minhas-compras');
  const vazio  = document.getElementById('minhas-compras-vazio');
  const wrap   = document.getElementById('tabela-minhas-compras-wrap');
  const resumo = document.getElementById('resumo-compras');

  try {
    const res = await fetch(`${API}/vendas/minhas`, { headers: authHeader() });
    if (!res.ok) { mostrarMsg('Erro ao carregar compras.', 'err'); return; }

    const compras = await res.json();

    if (!Array.isArray(compras) || !compras.length) {
      vazio.style.display = 'block';
      wrap.style.display  = 'none';
      resumo.innerHTML    = '';
      return;
    }

    vazio.style.display = 'none';
    wrap.style.display  = 'table';

    tbody.innerHTML = compras.map(c => `
      <tr>
        <td>${c.Produto ? c.Produto.nome : '-'}</td>
        <td>${c.Produto ? c.Produto.categoria : '-'}</td>
        <td>${c.quantidade}</td>
        <td>R$ ${Number(c.total).toFixed(2)}</td>
        <td>${new Date(c.createdAt).toLocaleDateString('pt-BR')}</td>
      </tr>`).join('');

    const totalGasto = compras.reduce((acc, c) => acc + Number(c.total), 0);
    resumo.innerHTML = `
      <span>Total de compras: <strong>${compras.length}</strong></span>
      <span>Total gasto: <strong>R$ ${totalGasto.toFixed(2)}</strong></span>`;

  } catch {
    mostrarMsg('Erro ao conectar com o servidor.', 'err');
  }
}
