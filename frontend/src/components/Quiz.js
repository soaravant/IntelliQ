import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom"
import Axios from "axios";

function Quiz() {
	// Load Parameters
	const { questionnaireid } = useParams();
	
	// GET Questionnaire Data
	const [data, setData] = useState(null)
	useEffect(() => {
		Axios.get("/api/questionnaire/" + questionnaireid).then((response) => {
			console.log(response.data);
			setData(response.data);
		});
	}, [questionnaireid]);

	// Session ID Maker
	function makeid(length) {
		let result = '';
		const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
		const charactersLength = characters.length;
		let counter = 0;
		while (counter < length) {
		  result += characters.charAt(Math.floor(Math.random() * charactersLength));
		  counter += 1;
		}
		console.log(result);
		return result;
	}

	// Handle Click Event on Link
	let navigate = useNavigate();
	function handleClickEvent(e) {
		e.preventDefault();

		// POST Request for NEW Session
		const session = makeid(4);
		Axios.post("/api/doanswer/" + questionnaireid + "/" + data['questions']['0']['qID'] + "/" + session).then((response) => {
			console.log(session);
		});

		// Navigate to First Question
		navigate("/quiz/" + data['questionnaireID'] + "/" + data['questions']['0']['qID'] + "/" + session);
	}


	return (
		<div class="page-wrapper-copy light-grey">
			<div class="section-copy daek-page-header wf-section">
				<div class="container w-container">
					<div class="ebook-page-grid-copy">
						<h1 class="question">{data && data['questionnaireTitle']}</h1>
					</div>
				</div>
			</div>
			<div class="section wf-section">
				<div class="container w-container">
					<Link onClick={handleClickEvent} to={data && "/quiz/" + data['questionnaireID'] + "/" + data['questions']['0']['qID'] + "/" + makeid(4)}>
						<button class="button w-button">Start Quiz</button>
					</Link>
				</div>
			</div>
		</div>
	);
}

export default Quiz;