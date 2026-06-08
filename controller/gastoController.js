const {
  cadastrarGasto,
  removerGasto,
  buscarGasto,
  listarGastos,
  totalGastos,
  contarGastos,
} = require("../service/gastoService");

function adicionarGasto(descricao, categoria, valor) {
  const resultado = cadastrarGasto(descricao, categoria, valor);
  if (!resultado) {
    return { sucesso: false, mensagem: "Gasto inválido ou já cadastrado." };
  }
  return { sucesso: true, mensagem: `Gasto "${descricao}" cadastrado com sucesso.` };
}

function excluirGasto(descricao) {
  const resultado = removerGasto(descricao);
  if (!resultado) {
    return { sucesso: false, mensagem: "Gasto não encontrado." };
  }
  return { sucesso: true, mensagem: `Gasto "${descricao}" removido.` };
}

function consultarGasto(descricao) {
  const gasto = buscarGasto(descricao);
  if (!gasto) {
    return { sucesso: false, mensagem: "Gasto não encontrado." };
  }
  return { sucesso: true, dados: gasto };
}

function verTodosGastos() {
  const lista = listarGastos();
  return {
    sucesso: true,
    total: lista.length,
    dados: lista,
  };
}

function verTotalGasto() {
  return {
    sucesso: true,
    totalItens: contarGastos(),
    totalValor: totalGastos(),
  };
}

module.exports = {
  adicionarGasto,
  excluirGasto,
  consultarGasto,
  verTodosGastos,
  verTotalGasto,
};
