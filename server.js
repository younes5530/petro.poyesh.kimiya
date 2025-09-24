const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database('./db.sqlite');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    value INTEGER,
    date TEXT,
    approved INTEGER
  )`);

  db.run(`INSERT OR IGNORE INTO items (id, name, value, date, approved) VALUES
    (1,'علی',120,'2025-09-24',0),
    (2,'سارا',200,'2025-09-25',1),
    (3,'محمد',150,'2025-09-26',0),
    (4,'لیلا',180,'2025-09-27',1)`);
});

app.get('/items', (req, res) => {
  db.all('SELECT * FROM items', [], (err, rows) => {
    if (err) throw err;
    res.json(rows);
  });
});

app.post('/items/:id', (req, res) => {
  const { id } = req.params;
  const { name, value, date, approved } = req.body;
  db.run('UPDATE items SET name=?, value=?, date=?, approved=? WHERE id=?',
    [name, value, date, approved, id],
    function(err){
      if(err) return res.status(500).json({error: err.message});
      res.json({success:true});
    });
});

app.listen(5000, () => console.log('Backend running on port 5000'));
