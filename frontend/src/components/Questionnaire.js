import { Link } from "react-router-dom"

function Questionnaire({ id, title }) {
	// Get meaningful descriptions for each questionnaire
	const getDescription = (questionnaireId) => {
		switch(questionnaireId) {
			case 'QQ000':
				return 'Explore your preferences and interests through our comprehensive research questionnaire.';
			case 'QQ001':
				return 'Discover your perfect vacation destination based on your travel preferences and lifestyle.';
			case 'QQ002':
				return 'Find out which academic subjects align best with your interests and learning style.';
			default:
				return 'Take this questionnaire to discover more about yourself and your preferences.';
		}
	};

	return (
		<div role="listitem" class="ebook-box w-dyn-item">
			<Link to={"/quiz/" + id} class="card-text-link w-inline-block">
				<img src={process.env.PUBLIC_URL + '/img/questionnaire-' + id + '.jpg'} alt="First Smart Form" sizes="100vw" class="image-cover" />
				<div style={{ padding: '16px 20px 20px 20px', textAlign: 'left' }}>
					<h2 class="heading h3" style={{marginTop: '16px', marginBottom: '12px'}}>{title}</h2>
					<p class="paragraph small" style={{margin: '0', lineHeight: '1.4'}}>{getDescription(id)}</p>
				</div>
			</Link>
		</div>
	);
}

export default Questionnaire;