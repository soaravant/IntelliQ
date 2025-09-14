const mysql = require('mysql2/promise');

// Database connection for Vercel
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'intelliq',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
};

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { questionnaireID, questionID, session, optionID } = req.query;
    const connection = await mysql.createConnection(dbConfig);

    // Insert answer
    await connection.execute(
      'INSERT INTO answers (session, ans) VALUES (?, ?)',
      [session, optionID]
    );

    await connection.end();

    res.json("Session answer added successfully!");

  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json("Session answer NOT added!");
  }
}
