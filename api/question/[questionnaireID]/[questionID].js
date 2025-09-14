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
    const { questionnaireID, questionID } = req.query;
    const client = await pool.connect();

    // Get question details
    const questionResult = await client.query(
      'SELECT "questionnaireID", questions."qID", qtext, required, type FROM questions WHERE questions."qID" = $1 AND questions."questionnaireID" = $2',
      [questionID, questionnaireID]
    );

    if (questionResult.rows.length === 0) {
      client.release();
      return res.status(404).json({ error: 'Question not found' });
    }

    // Get options
    const optionsResult = await client.query(
      'SELECT "optID", opttxt, "nextqID" FROM options WHERE "qID" = $1 ORDER BY "optID"',
      [questionID]
    );

    client.release();

    res.json({
      ...questionResult.rows[0],
      options: optionsResult.rows
    });

  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
