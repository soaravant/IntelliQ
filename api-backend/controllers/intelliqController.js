const db = require('../database/database.js');

// Questionnaire Details
const questionnaire_details = (req, res) => {
const questionnaireID = req.params.questionnaireID;
let sql1 = `SELECT questionnaireID, questionnaireTitle FROM questionnaires WHERE questionnaireID = ? `;
let sql2 = `select keyword from keywords WHERE questionnaireID = ? `;
let sql3 = `select * from questions WHERE questionnaireID = ? order by qID `;
let keywords = [];
	db.query(sql1, [questionnaireID], (err, [results]) => {
		if (err) {
			console.log(err);
		}
		db.query(sql2, [questionnaireID], (err, keywordsJson) => {
			if (err) {
				console.log(err);
			}
			keywordsJson.forEach(keyword => { keywords.push(keyword['keyword']); });
			db.query(sql3, [questionnaireID], (err, questions) => {
				if (err) {
					console.log(err);
				}
				res.json({...results,keywords,questions});
			})
		})
			
	})
};


// Question Details
const question_details = (req, res) => {
	const questionnaireID = req.params.questionnaireID;
	const qid = req.params.questionID;
	let sql1 = `SELECT questionnaireID, questions.qID, qtext, required, type FROM questions WHERE questions.qID = ?  AND questions.questionnaireID = ? `;
	let sql2=`select optID, opttxt,nextqID from options WHERE qID = ? order by optID`;
	db.query(sql1, [qid, questionnaireID], (err, [results]) => {
		if (err) {
			console.log(err);
		}
		db.query(sql2, [qid], (err, options) => {
			if (err) {
				console.log(err);
			}
			res.json({...results,options});
		})
		
	})
};

// Insert Answer
const insert_answer = (req, res) => {
	const session = req.params.session;
	const optionID = req.params.optionID;
	let sql2 = `INSERT INTO answers (session, ans) VALUES (?, ?) `;
	db.query(sql2, [session, optionID],(err, result) => {
		if (err) {
			console.log(err);
			res.json("Session answer NOT added!");
		}
		res.json("Session answer added successfully!");
	});
};

// Insert Session
const insert_session = (req, res) => {
	const session = req.params.session;
	let sql1 = `INSERT INTO sessions (session) VALUES (?) `;
	db.query(sql1, [session],(err, result) => {
		if (err) {
			console.log(err);
			res.json("Session NOT added!");
		}
		res.json("Session added successfully!");
	});
};


// Session Answers
const session_answers = (req, res) => {
	const session = req.params.session;
	const questionnaireID = req.params.questionnaireID;
	let sql = `select distinct questions.questionnaireID,answers.session from questions,answers,options WHERE questions.qID=options.qID AND options.optID=answers.ans AND questions.questionnaireID = ? AND answers.session = ?`;
	let sqlnew = `select questions.qID,answers.ans from questions,answers,options WHERE questions.qID=options.qID AND options.optID=answers.ans AND questions.questionnaireID = ? AND answers.session = ?  order by qID`;		
	db.query(sql, [questionnaireID, session], (err, [results]) => {
			if (err) {
				console.log(err);
			}db.query(sqlnew, [questionnaireID, session], (err, answers) => {
				if (err) {
					console.log(err);
				}res.json({...results,answers});
			})
	})
};

// Question Answers
const question_answers = (req, res) => {
		const questionnaireID = req.params.questionnaireID;
		const qid = req.params.questionID;
		let sql = `select  questions.questionnaireID,questions.qID from questions,answers,options WHERE questions.qID=options.qID AND options.optID=answers.ans AND questions.questionnaireID = ? AND questions.qID = ? `;
		let sqlnew = `select answers.session, answers.ans from questions,answers,options WHERE questions.qID=options.qID AND options.optID=answers.ans AND questions.questionnaireID = ? AND questions.qID = ? order by session`;		
		db.query(sql, [questionnaireID, qid], (err, [results]) => {
				if (err) {
					console.log(err);
				}db.query(sqlnew, [questionnaireID, qid], (err, answers) => {
					if (err) {
						console.log(err);
					}res.json({...results,answers});
				})
		})
};


// Questionnaires
const questionnaires = (req, res) => {
	let sql1 = `SELECT questionnaireID, questionnaireTitle FROM questionnaires `;
	db.query(sql1, (err, results) => {
		if (err) {
			console.log(err);
		}
		res.json(results);
	})
};





module.exports = {
	questionnaire_details,
	question_details,
	insert_answer,
	insert_session,
	session_answers,
	question_answers,
	questionnaires
}
