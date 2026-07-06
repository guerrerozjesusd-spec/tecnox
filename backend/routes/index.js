var express = require('express');
var router = express.Router();
const pool = require('../db/connection');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.send('Backend funcionando');
});

/* POST login listing. */
router.post('/api/login', async function(req, res, next) {
  const { username, password } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM user WHERE username = ? AND password = ?', [username, password]);
    if (rows.length > 0) {
      res.send('Login successful');
    } else {
      res.status(401).send('Invalid username or password');
    }
  } catch (error) {
    console.error(error);
    res.status(500).send('Internal Server Error');
  }
});

module.exports = router;
