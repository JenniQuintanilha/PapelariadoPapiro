async function carregarVendas() {
  const res = await fetch(`${API}/vendas`);
  const vendas = await res.json();
  document.getElementById('tabela-vendas').innerHTML = vendas.map(v => `
    <tr>
      <td>${v.cliente}</td>
      <td>${v.Produto ? v.Produto.nome : '-'}</td>
      <td>${v.quantidade}</td>
      <td>R$ ${Number(v.total).toFixed(2)}</td>
      <td><button class="btn-del" onclick="cancelarVenda(${v.id})">Cancelar</button></td>
    </tr>`).join('');
}

document.getElementById('form-venda').addEventListener('submit', async (e) => {
  e.preventDefault();
  const res = await fetch(`${API}/vendas`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({
      cliente:    document.getElementById('v-cliente').value,
      produtoId:  document.getElementById('v-produto').value,
      quantidade: document.getElementById('v-quantidade').value,
    }),
  });
  const data = await res.json();
  if (res.ok) {
    mostrarMsg(data.mensagem);
    e.target.reset();
    carregarVendas();
    carregarProdutos();
  } else mostrarMsg(data.erro, 'err');
});

async function cancelarVenda(id) {
  if (!confirm('Cancelar venda e devolver estoque?')) return;
  const res = await fetch(`${API}/vendas/${id}`, {
    method: 'DELETE',
    headers: authHeader(),
  });
  const data = await res.json();
  res.ok ? mostrarMsg(data.mensagem) : mostrarMsg(data.erro, 'err');
  carregarVendas();
  carregarProdutos();
}
