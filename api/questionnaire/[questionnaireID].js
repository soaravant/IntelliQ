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
    const { questionnaireID } = req.query;
    const connection = await mysql.createConnection(dbConfig);

    // Get questionnaire details
    const [questionnaire] = await connection.execute(
      'SELECT questionnaireID, questionnaireTitle FROM questionnaires WHERE questionnaireID = ?',
      [questionnaireID]
    );

    if (questionnaire.length === 0) {
      await connection.end();
      return res.status(404).json({ error: 'Questionnaire not found' });
    }

    // Get keywords
    const [keywords] = await connection.execute(
      'SELECT keyword FROM keywords WHERE questionnaireID = ?',
      [questionnaireID]
    );

    // Get questions
    const [questions] = await connection.execute(
      'SELECT * FROM questions WHERE questionnaireID = ? ORDER BY qID',
      [questionnaireID]
    );

    await connection.end();

    const keywordsArray = keywords.map(k => k.keyword);

    res.json({
      ...questionnaire[0],
      keywords: keywordsArray,
      questions
    });

  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
