const { getGastos, limparGastos } = require("../database/gastoDatabase");

function cadastrarGasto(descricao, categoria, valor) {
  if (!descricao || !categoria || valor === undefined || valor === null) {
    return false;
  }

  if (typeof valor !== "number" || valor <= 0) {
    return false;
  }

  const gastos = getGastos();

  const jaCadastrado = gastos.find(
    (g) =>
      g.descricao.toLowerCase() === descricao.toLowerCase() &&
      g.categoria.toLowerCase() === categoria.toLowerCase()
  );

  if (jaCadastrado) {
    return false;
  }

  gastos.push({ descricao, categoria, valor });
  return true;
}

function removerGasto(descricao) {
  const gastos = getGastos();
  const index = gastos.findIndex(
    (g) => g.descricao.toLowerCase() === descricao.toLowerCase()
  );

  if (index === -1) return false;

  gastos.splice(index, 1);
  return true;
}

function buscarGasto(descricao) {
  const gastos = getGastos();
  return (
    gastos.find(
      (g) => g.descricao.toLowerCase() === descricao.toLowerCase()
    ) || null
  );
}

function listarGastos() {
  return getGastos();
}

function totalGastos() {
  return getGastos().reduce((acc, g) => acc + g.valor, 0);
}

function contarGastos() {
  return getGastos().length;
}

module.exports = {
  cadastrarGasto,
  removerGasto,
  buscarGasto,
  listarGastos,
  totalGastos,
  contarGastos,
};
