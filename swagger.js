const swaggerJSDoc = require('swagger-jsdoc');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'SQL Query API',
    version: '1.0.0',
    description: 'API для выполнения SQL запросов',
  },
  servers: [
    { url: 'http://localhost:10386' },
  ],
};

const options = {
  swaggerDefinition,
  apis: ['./*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
