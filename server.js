/**
 * server.js
 * -----------------------------------------------------------------------
 * Ponto de entrada da aplicação. Responsável apenas por iniciar o
 * servidor HTTP na porta configurada. A lógica das rotas fica isolada em
 * app.js para permitir que os testes importem a aplicação sem precisar
 * abrir uma porta real de rede.
 * -----------------------------------------------------------------------
 */

const app = require('./app');

const PORTA = process.env.PORT || 3000;

app.listen(PORTA, () => {
  console.log(`API de Monitoramento de Sensores IoT rodando na porta ${PORTA}`);
});
