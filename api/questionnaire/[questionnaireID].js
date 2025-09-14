const { Pool } = require('pg');

// Database connection for Vercel Postgres
const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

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
    const client = await pool.connect();

    // Get questionnaire details
    const questionnaireResult = await client.query(
      'SELECT "questionnaireID", "questionnaireTitle" FROM questionnaires WHERE "questionnaireID" = $1',
      [questionnaireID]
    );

    if (questionnaireResult.rows.length === 0) {
      client.release();
      return res.status(404).json({ error: 'Questionnaire not found' });
    }

    // Get keywords
    const keywordsResult = await client.query(
      'SELECT keyword FROM keywords WHERE "questionnaireID" = $1',
      [questionnaireID]
    );

    // Get questions
    const questionsResult = await client.query(
      'SELECT * FROM questions WHERE "questionnaireID" = $1 ORDER BY "qID"',
      [questionnaireID]
    );

    client.release();

    const keywordsArray = keywordsResult.rows.map(k => k.keyword);

    res.json({
      ...questionnaireResult.rows[0],
      keywords: keywordsArray,
      questions: questionsResult.rows
    });

  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
