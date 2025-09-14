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

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { questionnaireID, questionID } = req.query;
    const connection = await mysql.createConnection(dbConfig);

    // Get question details
    const [question] = await connection.execute(
      'SELECT questionnaireID, questions.qID, qtext, required, type FROM questions WHERE questions.qID = ? AND questions.questionnaireID = ?',
      [questionID, questionnaireID]
    );

    if (question.length === 0) {
      await connection.end();
      return res.status(404).json({ error: 'Question not found' });
    }

    // Get options
    const [options] = await connection.execute(
      'SELECT optID, opttxt, nextqID FROM options WHERE qID = ? ORDER BY optID',
      [questionID]
    );

    await connection.end();

    res.json({
      ...question[0],
      options
    });

  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
