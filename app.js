/**
 * app.js
 * -----------------------------------------------------------------------
 * API REST para o Sistema de Monitoramento de Sensores IoT.
 *
 * Este arquivo concentra a definição das rotas da aplicação. A lógica foi
 * separada do arquivo server.js (que apenas sobe o servidor HTTP) para
 * facilitar a escrita dos testes unitários com supertest, já que os testes
 * importam o "app" sem precisar abrir uma porta de rede real.
 * -----------------------------------------------------------------------
 */

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

// Caminho do arquivo JSON externo que armazena os dados simulados.
// Os dados NÃO ficam embutidos como strings literais no código-fonte,
// conforme exigido no enunciado do trabalho.
const DATA_PATH = path.join(__dirname, 'data', 'sensores.json');

/**
 * Função utilitária responsável por carregar os sensores a partir do
 * arquivo JSON externo. Centralizar a leitura aqui evita duplicação de
 * código entre as rotas e facilita o tratamento de erros (ex.: arquivo
 * corrompido ou ausente), retornando erro 500 quando necessário.
 */
function carregarSensores() {
  const conteudo = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(conteudo);
}

/**
 * GET /status
 * Rota de "health check" da aplicação. Usada, por exemplo, pelo pipeline
 * de CI/CD ou por ferramentas de monitoramento externas (Kubernetes,
 * load balancers, etc.) para verificar se a API está no ar.
 */
app.get('/status', (req, res) => {
  res.status(200).json({
    nome: 'IoT Sensor Monitoring API',
    versao: '1.0.0',
    status: 'online',
  });
});

/**
 * GET /sensores
 * Retorna a lista completa de sensores cadastrados no sistema de
 * monitoramento IoT (mínimo de 10 registros simulados, conforme exigido).
 */
app.get('/sensores', (req, res) => {
  try {
    const sensores = carregarSensores();
    res.status(200).json({
      total: sensores.length,
      dados: sensores,
    });
  } catch (erro) {
    // Erro 500: falha inesperada ao ler/parsear o arquivo de dados.
    res.status(500).json({
      erro: 'Erro interno ao carregar os dados dos sensores.',
      detalhes: erro.message,
    });
  }
});

/**
 * GET /sensores/:id
 * Retorna um único sensor a partir do identificador numérico informado
 * na URL. Caso o sensor não seja encontrado, retorna 404 com uma
 * estrutura de erro padronizada.
 */
app.get('/sensores/:id', (req, res) => {
  try {
    const sensores = carregarSensores();
    const id = parseInt(req.params.id, 10);

    const sensor = sensores.find((s) => s.id === id);

    if (!sensor) {
      return res.status(404).json({
        erro: 'Sensor não encontrado.',
        idConsultado: req.params.id,
      });
    }

    return res.status(200).json(sensor);
  } catch (erro) {
    return res.status(500).json({
      erro: 'Erro interno ao consultar o sensor.',
      detalhes: erro.message,
    });
  }
});

/**
 * Middleware de fallback para rotas não mapeadas. Retorna 404 padronizado
 * em vez do HTML default do Express.
 */
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

module.exports = app;
