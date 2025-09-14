import { Link } from "react-router-dom"

function Questionnaire({ id, title }) {
	return (
		<div role="listitem" class="ebook-box w-dyn-item">
			<Link to={"/quiz/" + id} class="card-text-link w-inline-block">
				<img src={process.env.PUBLIC_URL + '/img/questionnaire-' + id + '.jpg'} alt="First Smart Form" sizes="100vw" class="image-cover" />
				<div class="paragraph small">By Sotiris &amp; Lampros</div>
				<h2 class="heading h3">{title}</h2>
				<p class="paragraph small">Lorem ipsum dolor sit amet, consectetur adipiscing elit!</p>
			</Link>
		</div>
	);
}

export default Questionnaire;