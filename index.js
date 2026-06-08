const {
  adicionarGasto,
  excluirGasto,
  consultarGasto,
  verTodosGastos,
  verTotalGasto,
} = require("./controller/gastoController");

console.log("=== Sistema de Controle de Gastos Pessoais ===\n");

// Cadastrando gastos
console.log(adicionarGasto("Aluguel", "Moradia", 1200));
console.log(adicionarGasto("Mercado", "Alimentação", 350));
console.log(adicionarGasto("Netflix", "Lazer", 45));
console.log(adicionarGasto("Plano de Saúde", "Saúde", 280));
console.log(adicionarGasto("Aluguel", "Moradia", 1200)); // duplicata

// Consultando gasto
console.log("\n--- Consulta ---");
console.log(consultarGasto("Netflix"));

// Listagem geral
console.log("\n--- Listagem ---");
console.log(verTodosGastos());

// Total
console.log("\n--- Resumo financeiro ---");
console.log(verTotalGasto());

// Remover
console.log("\n--- Remoção ---");
console.log(excluirGasto("Netflix"));
console.log(verTotalGasto());
