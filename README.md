# API de Monitoramento de Sensores IoT

API REST desenvolvida como Trabalho Final da disciplina de **Cloud Computing** — Bacharelado em Sistemas de Informação, UNIDAVI.

Tema individual: **Infraestrutura para um Sistema de Monitoramento de Sensores IoT**.

## Sobre o projeto

A API simula o backend de uma plataforma de monitoramento de sensores IoT (temperatura, umidade, pressão, vibração, CO2, entre outros), expondo endpoints para consulta do status da aplicação e dos dados coletados pelos sensores.

## Tecnologias utilizadas

- Node.js
- Express
- Jest (testes unitários)
- Supertest (testes de rotas HTTP)
- ESLint (análise estática de código)
- GitHub Actions (Integração Contínua)

## Rotas disponíveis

| Método | Rota              | Descrição                                       |
|--------|-------------------|--------------------------------------------------|
| GET    | `/status`         | Retorna nome, versão e status da aplicação        |
| GET    | `/sensores`       | Retorna a lista completa de sensores cadastrados  |
| GET    | `/sensores/:id`   | Retorna um sensor específico pelo `id`            |

### Exemplo de resposta — `GET /sensores/1`

```json
{
  "id": 1,
  "nome": "Sensor Temperatura - Galpão A",
  "tipo": "temperatura",
  "unidade": "°C",
  "localizacao": "Galpão A - Setor Produção",
  "valorAtual": 24.6,
  "status": "ativo",
  "ultimaLeitura": "2026-06-28T14:32:00Z",
  "bateria": 87
}
```

## Como executar localmente (sem container)

Pré-requisitos: [Node.js 20+](https://nodejs.org/) instalado.

```bash
# 1. Clonar o repositório
git clone https://github.com/<seu-usuario>/iot-sensor-api.git
cd iot-sensor-api

# 2. Instalar as dependências
npm install

# 3. Executar a aplicação
npm start
```

A API ficará disponível em `http://localhost:3000`.

### Executando os testes

```bash
npm test
```

### Executando o lint

```bash
npm run lint
```

## Como executar com container (Docker)

Pré-requisitos: [Docker](https://www.docker.com/) instalado.

```bash
# 1. Construir a imagem
docker build -t iot-sensor-api .

# 2. Rodar o container, mapeando a porta 3000
docker run -p 3000:3000 iot-sensor-api
```

A API ficará disponível em `http://localhost:3000`.

## Integração Contínua

Este repositório possui um pipeline de CI configurado em `.github/workflows/ci.yml`, que é executado automaticamente a cada `push` ou `pull request` na branch `main`. O pipeline realiza:

1. Checkout do código;
2. Configuração do ambiente Node.js;
3. Instalação de dependências (`npm ci`);
4. Análise estática de código (lint);
5. Execução dos testes unitários com geração de relatório de cobertura.

## Estrutura do projeto

```
iot-sensor-api/
├── .github/
│   └── workflows/
│       └── ci.yml
├── data/
│   └── sensores.json
├── tests/
│   └── api.test.js
├── app.js
├── server.js
├── package.json
├── Dockerfile
└── README.md
```

## Autor

Trabalho Final — Disciplina de Cloud Computing
Prof. Esp. Ademar Perfoll Junior — UNIDAVI
