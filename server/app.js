const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.get('/api/evento', (req, res) => {
  const segundosNoFuturo = Math.floor(Math.random() * 120) + 10;
  const dataAlvo = new Date(Date.now() + segundosNoFuturo * 1000);
  res.json({ evento: dataAlvo.toISOString() });
});

app.listen(3000);
