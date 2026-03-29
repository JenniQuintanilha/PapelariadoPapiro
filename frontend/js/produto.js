async function carregarProdutos() {
  const res = await fetch(`${API}/produtos`);
  const produtos = await res.json();

  if (document.getElementById('tabela-produtos'))
    document.getElementById('tabela-produtos').innerHTML = produtos.map(p => `
      <tr>
        <td>${p.nome}</td>
        <td>${p.categoria}</td>
        <td>R$ ${Number(p.preco).toFixed(2)}</td>
        <td>${p.estoque}</td>
        <td>
          <button class="btn-edit" onclick="editarProduto(${p.id},'${p.nome}','${p.categoria}',${p.preco},${p.estoque})">Editar</button>
          <button class="btn-del"  onclick="deletarProduto(${p.id})">Remover</button>
        </td>
      </tr>`).join('');

  if (document.getElementById('v-produto'))
    document.getElementById('v-produto').innerHTML =
    '<option value="">Selecione o produto</option>' +
    produtos.map(p => `<option value="${p.id}">${p.nome} (estoque: ${p.estoque})</option>`).join('');
}

document.getElementById('form-produto')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('hidden-produto-id').value;
  const body = {
    nome:      document.getElementById('p-nome').value,
    categoria: document.getElementById('p-categoria').value,
    preco:     document.getElementById('p-preco').value,
    estoque:   document.getElementById('p-estoque').value,
  };
  const url    = id ? `${API}/produtos/${id}` : `${API}/produtos`;
  const method = id ? 'PUT' : 'POST';
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (res.ok) {
    mostrarMsg(id ? 'Produto atualizado!' : 'Produto cadastrado!');
    e.target.reset();
    document.getElementById('hidden-produto-id').value = '';
    document.getElementById('btn-salvar-produto').textContent = 'Cadastrar Produto';
    carregarProdutos();
  } else mostrarMsg(data.erro, 'err');
});

function editarProduto(id, nome, categoria, preco, estoque) {
  document.getElementById('hidden-produto-id').value = id;
  document.getElementById('p-nome').value      = nome;
  document.getElementById('p-categoria').value = categoria;
  document.getElementById('p-preco').value     = preco;
  document.getElementById('p-estoque').value   = estoque;
  document.getElementById('btn-salvar-produto').textContent = 'Salvar Alterações';
  window.scrollTo(0, 0);
}

async function deletarProduto(id) {
  if (!confirm('Remover produto?')) return;
  const res = await fetch(`${API}/produtos/${id}`, { method: 'DELETE', headers: authHeader() });
  const data = await res.json();
  res.ok ? mostrarMsg(data.mensagem) : mostrarMsg(data.erro, 'err');
  carregarProdutos();
}
