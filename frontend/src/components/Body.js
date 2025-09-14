import NavBar from "./NavBar";
import Footer from "./Footer";
import Questionnaires from "./Questionnaires";
import Quiz from "./Quiz";
import Question from "./Question";
import { Route, Routes } from "react-router-dom";

function Body() {
	return (
		<div class="body">
			<NavBar />
			
			<Routes>
				<Route exact path="/" element={<Questionnaires />}/>
				<Route exact path="/quiz/:questionnaireid" element={<Quiz />}/>
				<Route exact path="/quiz/:questionnaireid/:questionid/:session" element={<Question />}/>
				<Route exact path="/quiz/:questionnaireid/:questionid/:session/:ans" element={<Question />}/>
				<Route exact path="/quiz/:questionnaireid/0/:session/:ans" element={<Questionnaires />}/> 
			</Routes>

			<Footer />
		</div>
	);
  }
  
  export default Body;
