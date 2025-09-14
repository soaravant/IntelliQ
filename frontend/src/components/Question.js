import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom"
import Axios from "axios";

function Quiz() {
	// Load Parameters
	const { questionnaireid, questionid, session } = useParams();

	// GET Questionnaire Data
	const [data, setData] = useState(null)
	useEffect(() => {
		Axios.get("/api/questionnaire/" + questionnaireid).then((response) => {
			setData(response.data);
		});
	}, [questionnaireid]);


	const [Render, setRender] = useState(0)
	
	// GET Question Data
	const [question_data, setqData] = useState(null)
	useEffect(() => {
		Axios.get("/api/question/" + questionnaireid + "/" + questionid).then((response) => {
			setqData(response.data);
		});
	}, [Render, questionnaireid, questionid]);
	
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
			<div class="section wf-section" style={{
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				minHeight: 'calc(100vh - 200px)',
				padding: '40px 0'
			}}>
				<div class="container w-container" style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					gap: '24px',
					maxWidth: '500px',
					width: '100%'
				}}>
					{/* Email Input */}
					{question_data && question_data['options']['0']['opttxt'] !== '<open string>' &&
						<select 
							id="field" 
							name="field" 
							data-name="Field" 
							required="" 
							onChange={handleChange}
							style={{
								width: '100%',
								padding: '16px 20px',
								fontSize: '16px',
								border: '2px solid #e1e5e9',
								borderRadius: '12px',
								backgroundColor: '#ffffff',
								color: '#333333',
								outline: 'none',
								transition: 'all 0.3s ease',
								boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
								cursor: 'pointer'
							}}
							onFocus={(e) => {
								e.target.style.borderColor = '#4a90e2';
								e.target.style.boxShadow = '0 4px 16px rgba(74, 144, 226, 0.2)';
							}}
							onBlur={(e) => {
								e.target.style.borderColor = '#e1e5e9';
								e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
							}}
						>
							<option value="0">Select one...</option>
							{question_data['options'].map((row, i) => (
								<option key={i} className={row['nextqID'] || 0} name={row['optID']} value={row['nextqID'] || 0}>{row['opttxt']}</option>
							))}
						</select>
					}

					{/* Text Input */}
					{question_data && question_data['options']['0']['opttxt'] === '<open string>' &&
						<input 
							type="email" 
							name={question_data['options']['0']['optID']} 
							id="email" 
							placeholder="Enter email" 
							style={{
								width: '100%',
								padding: '16px 20px',
								fontSize: '16px',
								border: '2px solid #e1e5e9',
								borderRadius: '12px',
								backgroundColor: '#ffffff',
								color: '#333333',
								outline: 'none',
								transition: 'all 0.3s ease',
								boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
							}}
							onFocus={(e) => {
								e.target.style.borderColor = '#4a90e2';
								e.target.style.boxShadow = '0 4px 16px rgba(74, 144, 226, 0.2)';
							}}
							onBlur={(e) => {
								e.target.style.borderColor = '#e1e5e9';
								e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
							}}
						/>
					}

					<Link onClick={handleClickEvent} to={data && "/quiz/" + data['questionnaireID'] + "/" + nextqID  + "/" + session + "/" + answer}>
						<button style={{
							padding: '16px 32px',
							fontSize: '16px',
							fontWeight: '600',
							color: '#ffffff',
							backgroundColor: '#000000',
							border: 'none',
							borderRadius: '12px',
							cursor: 'pointer',
							transition: 'all 0.3s ease',
							boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
							minWidth: '160px'
						}}
						onMouseEnter={(e) => {
							e.target.style.backgroundColor = '#333333';
							e.target.style.transform = 'translateY(-2px)';
							e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.4)';
						}}
						onMouseLeave={(e) => {
							e.target.style.backgroundColor = '#000000';
							e.target.style.transform = 'translateY(0)';
							e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.3)';
						}}
						>
							Next Question
						</button>
					</Link>
				</div>
			</div>
		</div>
	);
}

export default Quiz;