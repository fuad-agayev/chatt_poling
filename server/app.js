import express from 'express';
import cors from 'cors';
import { pool } from './database/db.js';


const PORT = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.json());

app.post('/register', async(req, res) => {
  const { email, password } = req.body;
  const results = await pool.query('INSERT INTO users (email, password) VALUES ($1, $2) RETURNING *',
    [email, password]);
  res.json(results.rows[0]);
});

app.post('/login', async(req, res)=> {
  const { email, password } = req.body;
  const results = await pool.query('SELECT * FROM users WHERE email = $1 AND password = $2', 
    [email, password]
  );
  res.json(results.rows[0]);
});

app.post('/messages', async(req, res)=> {
  const { sender_id, receiver_id, content } = req.body;
  const results = await pool.query('INSERT INTO messages (sender_id, receiver_id, content) VALUES ($1, $2, $3) RETURNING *',
    [sender_id, receiver_id, content]
  );
  res.json(results.rows[0]);
})

app.get('/messages', async(req, res) => {
  const { user1, user2 } = req.query;
  const results = await pool.query(
    `SELECT * FROM messages
                       WHERE (sender_id = $1 AND receiver_id = $2) 
                       OR(sender_id =$2 AND receiver_id = $1)
                       ORDER BY created_at ASC
                       `,
               [user1, user2]
  )
                      res.json(results.rows);
                                                      
});

app.get('/users', async (req, res) => {
  const results = await pool.query('SELECT id, email FROM users');
  res.json(results.rows);
  
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})




