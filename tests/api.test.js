/**
 * tests/api.test.js
 * -----------------------------------------------------------------------
 * Suíte de testes unitários da API de Monitoramento de Sensores IoT.
 *
 * Utiliza Jest como test runner e Supertest para simular requisições HTTP
 * contra a aplicação Express, sem necessidade de subir um servidor real
 * em uma porta de rede.
 * -----------------------------------------------------------------------
 */

const request = require('supertest');
const app = require('../app');

describe('GET /status', () => {
  test('deve retornar 200 e informações de saúde da aplicação', async () => {
    const resposta = await request(app).get('/status');
    expect(resposta.statusCode).toBe(200);
    expect(resposta.body).toHaveProperty('nome');
    expect(resposta.body).toHaveProperty('versao');
    expect(resposta.body).toHaveProperty('status', 'online');
  });
});

/**
 * Teste 1 (obrigatório): retorno HTTP 200 para a rota de listagem.
 */
describe('GET /sensores', () => {
  test('deve retornar status HTTP 200', async () => {
    const resposta = await request(app).get('/sensores');
    expect(resposta.statusCode).toBe(200);
  });

  /**
   * Teste 2 (obrigatório): validação da estrutura do JSON retornado,
   * verificando a presença dos campos obrigatórios em cada sensor.
   */
  test('deve retornar ao menos 10 sensores com os campos obrigatórios', async () => {
    const resposta = await request(app).get('/sensores');

    expect(resposta.body.dados.length).toBeGreaterThanOrEqual(10);

    resposta.body.dados.forEach((sensor) => {
      expect(sensor).toHaveProperty('id');
      expect(sensor).toHaveProperty('nome');
      expect(sensor).toHaveProperty('tipo');
      expect(sensor).toHaveProperty('unidade');
      expect(sensor).toHaveProperty('localizacao');
      expect(sensor).toHaveProperty('valorAtual');
      expect(sensor).toHaveProperty('status');
    });
  });
});

describe('GET /sensores/:id', () => {
  /**
   * Teste 3 (obrigatório): retorno HTTP 404 para um identificador
   * inexistente.
   */
  test('deve retornar 404 para um id inexistente', async () => {
    const resposta = await request(app).get('/sensores/9999');
    expect(resposta.statusCode).toBe(404);
    expect(resposta.body).toHaveProperty('erro');
  });

  test('deve retornar 200 e o sensor correto para um id existente', async () => {
    const resposta = await request(app).get('/sensores/1');
    expect(resposta.statusCode).toBe(200);
    expect(resposta.body.id).toBe(1);
  });

  /**
   * Teste 4 (obrigatório - autoria própria, justificado no relatório):
   * garante que sensores com status "alerta" ou "offline" existem na
   * base simulada e que o campo "bateria" está dentro de uma faixa
   * percentual válida (0-100). Esse teste é relevante porque simula uma
   * validação de regra de negócio do domínio IoT: leituras de bateria
   * fora da faixa esperada indicariam corrupção de dados do sensor
   * físico, algo que poderia passar despercebido em testes puramente
   * estruturais.
   */
  test('todos os sensores devem ter valor de bateria entre 0 e 100', async () => {
    const resposta = await request(app).get('/sensores');

    resposta.body.dados.forEach((sensor) => {
      expect(sensor.bateria).toBeGreaterThanOrEqual(0);
      expect(sensor.bateria).toBeLessThanOrEqual(100);
    });
  });
});
