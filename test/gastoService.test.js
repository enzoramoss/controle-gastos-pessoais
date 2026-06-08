const {
  cadastrarGasto,
  removerGasto,
  buscarGasto,
  listarGastos,
  totalGastos,
  contarGastos,
} = require("../service/gastoService");
const { limparGastos } = require("../database/gastoDatabase");

beforeEach(() => {
  limparGastos();
});

// ─────────────────────────────────────────────
// Requisito 1 — Cadastro de gasto
// ─────────────────────────────────────────────
describe("Requisito 1 - Cadastro de gasto", () => {
  test("Deve retornar true ao cadastrar um gasto válido", () => {
    const resultado = cadastrarGasto("Aluguel", "Moradia", 1200);
    expect(resultado).toBe(true);
  });

  test("Deve salvar o gasto no banco após cadastro", () => {
    cadastrarGasto("Mercado", "Alimentação", 350);
    const lista = listarGastos();
    expect(lista.length).toBe(1);
    expect(lista[0].descricao).toBe("Mercado");
  });
});

// ─────────────────────────────────────────────
// Requisito 2 — Campos obrigatórios
// ─────────────────────────────────────────────
describe("Requisito 2 - Campos obrigatórios", () => {
  test("Deve retornar false se a descrição não for informada", () => {
    expect(cadastrarGasto("", "Alimentação", 100)).toBe(false);
  });

  test("Deve retornar false se a categoria não for informada", () => {
    expect(cadastrarGasto("Supermercado", "", 100)).toBe(false);
  });

  test("Deve retornar false se o valor não for informado", () => {
    expect(cadastrarGasto("Supermercado", "Alimentação", null)).toBe(false);
  });

  test("Deve retornar false se o valor for zero ou negativo", () => {
    expect(cadastrarGasto("Academia", "Saúde", 0)).toBe(false);
    expect(cadastrarGasto("Academia", "Saúde", -50)).toBe(false);
  });
});

// ─────────────────────────────────────────────
// Requisito 3 — Impedir duplicatas
// ─────────────────────────────────────────────
describe("Requisito 3 - Impedir duplicatas", () => {
  test("Não deve cadastrar dois gastos com mesma descrição e categoria", () => {
    cadastrarGasto("Netflix", "Lazer", 45);
    const resultado = cadastrarGasto("Netflix", "Lazer", 45);
    expect(resultado).toBe(false);
  });

  test("Deve permitir mesma descrição em categorias diferentes", () => {
    cadastrarGasto("Consulta", "Saúde", 200);
    const resultado = cadastrarGasto("Consulta", "Educação", 200);
    expect(resultado).toBe(true);
  });
});

// ─────────────────────────────────────────────
// Requisito 4 — Remover gasto
// ─────────────────────────────────────────────
describe("Requisito 4 - Remover gasto", () => {
  test("Deve retornar true ao remover gasto existente", () => {
    cadastrarGasto("Luz", "Moradia", 130);
    expect(removerGasto("Luz")).toBe(true);
  });

  test("Deve retornar false ao tentar remover gasto inexistente", () => {
    expect(removerGasto("GastoInexistente")).toBe(false);
  });

  test("Deve remover o gasto do banco após exclusão", () => {
    cadastrarGasto("Água", "Moradia", 80);
    removerGasto("Água");
    expect(listarGastos().length).toBe(0);
  });
});

// ─────────────────────────────────────────────
// Requisito 5 — Buscar gasto
// ─────────────────────────────────────────────
describe("Requisito 5 - Buscar gasto", () => {
  test("Deve retornar o gasto ao buscar pela descrição", () => {
    cadastrarGasto("Spotify", "Lazer", 20);
    const gasto = buscarGasto("Spotify");
    expect(gasto).not.toBeNull();
    expect(gasto.categoria).toBe("Lazer");
  });

  test("Deve retornar null ao buscar gasto inexistente", () => {
    expect(buscarGasto("DescricaoQueNaoExiste")).toBeNull();
  });
});

// ─────────────────────────────────────────────
// Requisito 6 — Listar gastos
// ─────────────────────────────────────────────
describe("Requisito 6 - Listar gastos", () => {
  test("Deve listar todos os gastos cadastrados", () => {
    cadastrarGasto("Aluguel", "Moradia", 1200);
    cadastrarGasto("Mercado", "Alimentação", 300);
    expect(listarGastos().length).toBe(2);
  });

  test("Deve retornar lista vazia quando não há gastos", () => {
    expect(listarGastos().length).toBe(0);
  });
});

// ─────────────────────────────────────────────
// Requisito 7 — Total de gastos
// ─────────────────────────────────────────────
describe("Requisito 7 - Total de gastos", () => {
  test("Deve retornar a soma dos valores dos gastos", () => {
    cadastrarGasto("Aluguel", "Moradia", 1000);
    cadastrarGasto("Mercado", "Alimentação", 500);
    expect(totalGastos()).toBe(1500);
  });

  test("Deve retornar a quantidade correta de gastos", () => {
    cadastrarGasto("Aluguel", "Moradia", 1000);
    expect(contarGastos()).toBe(1);
  });
});
