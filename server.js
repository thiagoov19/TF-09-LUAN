const express = require('express');
const app = express();

const routes = require('./routes'); // aponta para seu index.js

app.use(express.json()); // MUITO IMPORTANTE
app.use(routes);

app.get('/', (req, res) => {
  res.send('API funcionando');
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});