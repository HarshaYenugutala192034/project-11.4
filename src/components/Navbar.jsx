import { Link, useNavigate } from "react-router-dom";

function Navbar(){

const navigate = useNavigate()

const logout = () =>{

localStorage.removeItem("auth")

navigate("/login")

}

return(

<nav className="navbar">

<h2 className="logo"> SPA</h2>

<div className="nav-links">

<Link to="/">Home</Link>
<Link to="/login">Login</Link>
<Link to="/dashboard">Dashboard</Link>

<button className="logout-btn" onClick={logout}>
Logout
</button>

</div>

</nav>

)

}

export default Navbar