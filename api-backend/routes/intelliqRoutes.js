const express = require('express');
const intelliqController = require('../controllers/intelliqController.js');

const router = express.Router();

router.get('/questionnaire/:questionnaireID', intelliqController.questionnaire_details);
router.get('/question/:questionnaireID/:questionID', intelliqController.question_details);
router.post('/doanswer/:questionnaireID/:questionID/:session/:optionID', intelliqController.insert_answer);
router.post('/doanswer/:questionnaireID/:questionID/:session', intelliqController.insert_session);
router.get('/getsessionanswers/:questionnaireID/:session', intelliqController.session_answers);
router.get('/getquestionanswers/:questionnaireID/:questionID', intelliqController.question_answers);
router.get('/questionnaires', intelliqController.questionnaires);


module.exports = router;