// Banco de dados em memória — armazena os gastos cadastrados
const gastos = [];

function getGastos() {
  return gastos;
}

function limparGastos() {
  gastos.length = 0;
}

module.exports = { getGastos, limparGastos };
