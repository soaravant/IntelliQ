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

    // Get question info
    const [questionInfo] = await connection.execute(
      'SELECT questions.questionnaireID, questions.qID FROM questions, answers, options WHERE questions.qID = options.qID AND options.optID = answers.ans AND questions.questionnaireID = ? AND questions.qID = ?',
      [questionnaireID, questionID]
    );

    // Get answers
    const [answers] = await connection.execute(
      'SELECT answers.session, answers.ans FROM questions, answers, options WHERE questions.qID = options.qID AND options.optID = answers.ans AND questions.questionnaireID = ? AND questions.qID = ? ORDER BY session',
      [questionnaireID, questionID]
    );

    await connection.end();

    res.json({
      ...questionInfo[0],
      answers
    });

  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
