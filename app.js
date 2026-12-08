// Intentionally vulnerable sample for code scanning tests. Do not deploy.
const express = require('express');
const { exec } = require('child_process');
const app = express();

app.get('/run', (req, res) => {
  exec(req.query.cmd, (err, out) => res.send(out));
});

app.get('/hello', (req, res) => {
  res.send('<h1>Hello ' + req.query.name + '</h1>');
});

app.listen(3000);
