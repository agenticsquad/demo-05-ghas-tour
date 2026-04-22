// ⚠️ DEMO FILE — Contains intentional vulnerabilities for GHAS workshop.
// DO NOT USE IN PRODUCTION.

const express = require('express');
const mysql = require('mysql');
const _ = require('lodash');

const app = express();

const db = mysql.createConnection({
  host: 'localhost',
  user: 'demo',
  password: 'demo',
  database: 'demo'
});

// ❌ SQL Injection — user input concatenated directly into query.
// CodeQL rule: js/sql-injection
app.get('/user', (req, res) => {
  const userId = req.query.id;
  const query = "SELECT * FROM users WHERE id = '" + userId + "'";
  db.query(query, (err, results) => {
    if (err) return res.status(500).send(err.message);
    res.json(results);
  });
});

// ❌ Reflected XSS — user input written to response without escaping.
// CodeQL rule: js/reflected-xss
app.get('/hello', (req, res) => {
  const name = req.query.name;
  res.send("<h1>Hello " + name + "</h1>");
});

// ❌ Prototype pollution via lodash.merge (CVE-2019-10744 in lodash <4.17.12).
// CodeQL rule: js/prototype-pollution-utility
app.post('/merge', express.json(), (req, res) => {
  const target = {};
  _.merge(target, req.body);
  res.json(target);
});

app.listen(3000, () => console.log('demo on :3000'));
