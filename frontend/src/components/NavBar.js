import { Link } from "react-router-dom"

function NavBar() {
  return (
    <div class="nav-bar w-nav">
			<div class="nav-container w-container">
				<div class="logo-div">
					<Link to="/" aria-current="page" class="nav-logo w-inline-block w--current">
						<img src="https://uploads-ssl.webflow.com/638f41ca78064994a08f058c/638f46f848ccb4f8c5d27f28_IntelliQ-Logo.png" width="Auto" alt="" class="logo" />
					</Link>
				</div>
			</div>
		</div>
  );
}

export default NavBar;

