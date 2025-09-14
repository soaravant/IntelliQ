import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom"
import Axios from "axios";

function Quiz() {
	// Load Parameters
	const { questionnaireid, questionid, session, ans } = useParams();

	// GET Questionnaire Data
	const [data, setData] = useState(null)
	useEffect(() => {
		Axios.get("/api/questionnaire/" + questionnaireid).then((response) => {
			setData(response.data);
		});
	}, []);


	const [Render, setRender] = useState(0)
	
	// GET Question Data
	const [question_data, setqData] = useState(null)
	useEffect(() => {
		Axios.get("/api/question/" + questionnaireid + "/" + questionid).then((response) => {
			setqData(response.data);
		});
	}, [Render]);
	
	// Handle Click Event on Link
	let answer;
	let navigate = useNavigate();
	function handleClickEvent(e) {
		e.preventDefault();

		setRender(Render + 1);
		console.log(nextqID);

		if (questionid === "P00") {
			answer = document.getElementById("email").name;
		}
		
		// POST Request for NEW Session Answer
		Axios.post("/api/doanswer/" + questionnaireid + "/" + questionid + "/" + session + "/" + answer).then((response) => {
			console.log(session);
		});

		// Navigate to Next Question
		navigate("/quiz/" + data['questionnaireID'] + "/" + nextqID  + "/" + session + "/" + answer);
		document.getElementById("field").value = 0;
	}

	// Handle Change Event on Select
	let nextqID = "P01";
	function handleChange(event) {
		nextqID = document.getElementById("field").value;
		console.log(nextqID);
		var index = event.nativeEvent.target.selectedIndex;
		console.log(index);
		if (index !== 0){
			answer = question_data['options'][index-1]['optID'];
		}
		else{
			answer = null;
		}
		console.log(answer);
	}


	return (
		<div class="page-wrapper-copy light-grey">
			<div class="section-copy daek-page-header wf-section">
				<div class="container w-container">
					<div class="ebook-page-grid-copy">
						<h1 class="question">{question_data && question_data['qtext']}</h1>
					</div>
				</div>
			</div>
			<div class="section wf-section">
				<div class="container w-container">
					{/* Email */}
					{question_data && question_data['options']['0']['opttxt'] !== '<open string>' &&
						<select id="field" name="field" data-name="Field" required="" class="options w-select" onChange={handleChange}>
							<option value="0">Select one...</option>
							{question_data['options'].map((row, i) => (
								<option className={row['nextqID'] || 0} name={row['optID']} value={row['nextqID'] || 0}>{row['opttxt']}</option>
							))}
						</select>
					}

					{/* Select */}
					{question_data && question_data['options']['0']['opttxt'] === '<open string>' &&
						<input type="email" name={question_data['options']['0']['optID']} id="email" placeholder="Enter email" />
					}

					<div className="spacer light-grey"></div>

					<Link onClick={handleClickEvent} to={data && "/quiz/" + data['questionnaireID'] + "/" + nextqID  + "/" + session + "/" + answer}>
						<button class="button w-button">Next Question</button>
					</Link>
				</div>
			</div>
		</div>
	);
}

export default Quiz;