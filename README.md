# 💸 Sistema de Controle de Gastos Pessoais

> Projeto pessoal desenvolvido com lógica de programação pura (sem bibliotecas externas), testes automatizados com Jest e pipeline de CI/CD com GitHub Actions.

---

## 🗂️ Sumário

1. [Sobre o Projeto](#sobre-o-projeto)
2. [Elicitação de Requisitos](#elicitação-de-requisitos)
3. [Arquitetura do Projeto](#arquitetura-do-projeto)
4. [Como Rodar o Projeto](#como-rodar-o-projeto)
5. [Testes Automatizados](#testes-automatizados)
6. [Pipeline CI/CD](#pipeline-cicd)
7. [Explicação das Técnicas Utilizadas](#explicação-das-técnicas-utilizadas)

---

## Sobre o Projeto

Esse sistema resolve um problema real do dia a dia: **controlar os gastos pessoais de forma simples e confiável**. Sem banco de dados externo, sem frameworks — apenas lógica de programação, organização em camadas e testes que garantem que tudo funciona.

A ideia surgiu da dificuldade de saber para onde o dinheiro vai todo mês. Com esse sistema é possível registrar gastos por categoria, consultar, remover e ver o total gasto — tudo via código, com garantia de qualidade por meio de testes automatizados.

---

## Elicitação de Requisitos

> A elicitação de requisitos é o processo de **identificar, entrevistar e documentar** o que o sistema precisa fazer antes de escrever qualquer código.

### 👤 Stakeholder (Usuário do Sistema)

| Campo     | Descrição                                                       |
| --------- | --------------------------------------------------------------- |
| Quem é    | Pessoa física que quer controlar seus gastos mensais            |
| Objetivo  | Registrar, consultar e visualizar gastos por categoria          |
| Dor atual | Não saber quanto gasta por mês ou em qual categoria gasta mais  |

---

### 📌 Requisitos Funcionais

São as **funcionalidades que o sistema deve ter** — o que ele faz.

| ID   | Requisito              | Descrição                                                                      |
| ---- | ---------------------- | ------------------------------------------------------------------------------ |
| RF01 | Cadastrar gasto        | O sistema deve permitir adicionar um gasto com descrição, categoria e valor    |
| RF02 | Campos obrigatórios    | Descrição, categoria e valor são obrigatórios. Sem eles, o cadastro falha      |
| RF03 | Impedir duplicatas     | Não é possível cadastrar dois gastos com mesma descrição e mesma categoria     |
| RF04 | Remover gasto          | O sistema deve permitir remover um gasto pela descrição                        |
| RF05 | Buscar gasto           | O sistema deve retornar os dados de um gasto ao buscar pela descrição          |
| RF06 | Listar gastos          | O sistema deve exibir todos os gastos cadastrados                              |
| RF07 | Calcular total         | O sistema deve retornar a soma dos valores e a quantidade de gastos registrados |

---

### 📌 Requisitos Não Funcionais

São as **qualidades do sistema** — como ele se comporta.

| ID    | Requisito          | Descrição                                                               |
| ----- | ------------------ | ----------------------------------------------------------------------- |
| RNF01 | Sem bibliotecas    | Toda lógica usa apenas JavaScript puro (sem express, mongoose, etc.)    |
| RNF02 | Testável           | Todo o sistema deve ser coberto por testes automatizados com Jest       |
| RNF03 | Banco inicia vazio | Cada execução de teste começa com o banco zerado                        |
| RNF04 | CI/CD automatizado | O projeto deve rodar testes e build automaticamente via GitHub Actions  |
| RNF05 | Código organizado  | Separação clara entre database, service e controller                    |

---

### 📌 Regras de Negócio

| ID   | Regra                                                                        |
| ---- | ---------------------------------------------------------------------------- |
| RN01 | Um gasto só é cadastrado se descrição, categoria e valor forem válidos       |
| RN02 | Valor deve ser numérico e maior que zero                                     |
| RN03 | Dois gastos com mesma descrição e mesma categoria são considerados duplicata |
| RN04 | A remoção é feita pela descrição (case-insensitive)                          |
| RN05 | A busca é feita pela descrição e retorna o objeto completo ou null           |

---

## Arquitetura do Projeto

```
controle-gastos-pessoais/
├── database/
│   └── gastoDatabase.js       ← Armazena os dados em memória (array)
├── service/
│   └── gastoService.js        ← Regras de negócio (cadastrar, remover, buscar, calcular)
├── controller/
│   └── gastoController.js     ← Interface com o mundo externo (respostas formatadas)
├── test/
│   └── gastoService.test.js   ← Testes automatizados com Jest
├── .github/
│   └── workflows/
│       └── ci.yml             ← Pipeline de CI/CD (GitHub Actions)
├── index.js
├── package.json
└── README.md
```

### Por que essa divisão?

| Camada       | Responsabilidade                                                     |
| ------------ | -------------------------------------------------------------------- |
| `database`   | Guardar e expor os dados (único lugar que sabe onde os dados ficam)  |
| `service`    | Aplicar as regras de negócio (validar, buscar, cadastrar, calcular)  |
| `controller` | Formatar as respostas para quem usa o sistema                        |
| `test`       | Garantir que as regras funcionam corretamente                        |

---

## Como Rodar o Projeto

### Pré-requisitos

- Node.js 18+
- npm

### Instalação

```bash
git clone https://github.com/enzoramoss/exercicios-3ds.git
cd exercicios-3ds
npm install
```

### Executar o sistema

```bash
npm start
```

### Executar os testes

```bash
npm test
```

---

## Testes Automatizados

O projeto usa **Jest** para testes. Cada requisito funcional tem seu próprio bloco de testes.

Exemplo de saída esperada:

```
PASS test/gastoService.test.js
  Requisito 1 - Cadastro de gasto
    ✓ Deve retornar true ao cadastrar um gasto válido
    ✓ Deve salvar o gasto no banco após cadastro
  Requisito 2 - Campos obrigatórios
    ✓ Deve retornar false se a descrição não for informada
    ✓ Deve retornar false se a categoria não for informada
    ✓ Deve retornar false se o valor não for informado
    ✓ Deve retornar false se o valor for zero ou negativo
  Requisito 3 - Impedir duplicatas
    ✓ Não deve cadastrar dois gastos com mesma descrição e categoria
    ✓ Deve permitir mesma descrição em categorias diferentes
  ...

Tests: 17 passed, 17 total
```

### Técnicas de teste usadas

| Técnica        | Onde aparece            | O que faz                                       |
| -------------- | ----------------------- | ----------------------------------------------- |
| `beforeEach`   | Antes de cada teste     | Limpa o banco para o teste começar zerado       |
| `describe`     | Agrupa por requisito    | Organiza os testes em blocos temáticos          |
| `test` / `it`  | Cada caso individual    | Define o que está sendo testado                 |
| `expect`       | Dentro de cada teste    | Verifica se o resultado é o esperado            |
| `toBe`         | Comparações simples     | Compara valores primitivos (true, false, 0...)  |
| `toBeNull`     | Busca sem resultado     | Verifica se o retorno foi null                  |
| `not.toBeNull` | Busca com resultado     | Verifica que o retorno não é null               |

---

## Pipeline CI/CD

O arquivo `.github/workflows/ci.yml` define dois jobs que rodam automaticamente no GitHub.

### Quando o pipeline roda?

| Evento                   | Branches afetadas  |
| ------------------------ | ------------------ |
| `push` (envio de código) | `main` e `develop` |
| `pull_request` (revisão) | `main`             |

### Estrutura do pipeline

```
Pipeline CI
│
├── JOB 1: test  ──────────────────────────────────────
│   ├── Step 1: Checkout do código
│   ├── Step 2: Configurar Node.js 18
│   ├── Step 3: npm install
│   └── Step 4: npm test (Jest)
│
└── JOB 2: build  (só roda se JOB 1 passar) ──────────
    ├── Step 1: Checkout do código
    ├── Step 2: Configurar Node.js 18
    ├── Step 3: npm install
    ├── Step 4: Verificar estrutura de arquivos
    └── Step 5: Simular empacotamento (node index.js)
```

### Conceitos de CI/CD usados

| Conceito      | Onde está no projeto                                        |
| ------------- | ----------------------------------------------------------- |
| **Pipeline**  | O arquivo `.github/workflows/ci.yml` inteiro                |
| **Job**       | `test` e `build` — blocos independentes de trabalho         |
| **Step**      | Cada `- name:` dentro de um job                             |
| **Branch**    | `main` e `develop` definidos no `on: push`                  |
| **Variables** | `env: NODE_VERSION` e `PROJECT_NAME`                        |
| **needs**     | `needs: test` — o build só roda se os testes passarem       |
| **cache**     | `cache: "npm"` — acelera builds reutilizando node_modules   |
| **triggers**  | `on: push` e `on: pull_request`                             |

---

## Explicação das Técnicas Utilizadas

### O que é CI/CD?

**CI (Integração Contínua)** significa que, sempre que alguém envia código novo, o sistema roda os testes automaticamente para garantir que nada quebrou.

**CD (Entrega Contínua)** significa que, após os testes passarem, o código pode ser empacotado e enviado para produção automaticamente.

### Por que usar?

Sem CI/CD: você envia código, esquece de testar, e só descobre o erro dias depois.  
Com CI/CD: o GitHub testa automaticamente e te avisa imediatamente se algo quebrou.

### Lógica de Programação Pura

Nenhuma biblioteca externa foi usada para a lógica do sistema. Tudo é feito com:
- **Arrays** para armazenar os dados em memória
- **Funções** para organizar as responsabilidades
- **Módulos CommonJS** (`require` / `module.exports`) para conectar as camadas
