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
  apis: ['./*.js'], // если аннотации в отдельных файлах роутов, либо пустой массив, если вы пишете OpenAPI полностью вручную
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
