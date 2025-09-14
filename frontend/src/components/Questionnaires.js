import { useEffect, useState } from "react";
import Axios from "axios";
import Questionnaire from "./Questionnaire";

function Questionnaires() {
	// Get ALL Questionnaires Data
	const [data, setData] = useState(null)
	useEffect(() => {
		Axios.get(`/api/questionnaires`).then((response) => {
			console.log(response.data);
			setData(response.data);
		});
	}, []);

	
	return (
		<div class="page-wrapper">
			<div class="section wf-section">
				<div class="container">
					<div class="collection-list-wrapper w-dyn-list">
						<div role="list" class="large-3-grid w-dyn-items">
							{data && data.map((row) => (
								<Questionnaire id={row['questionnaireID']} title={row['questionnaireTitle']} />
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Questionnaires;

