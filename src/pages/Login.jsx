import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

const [username,setUsername] = useState("")
const [password,setPassword] = useState("")

const navigate = useNavigate()

const handleSubmit = (e)=>{

e.preventDefault()

if(username==="admin" && password==="1234"){

localStorage.setItem("auth","true")

navigate("/dashboard")

}else{

alert("Invalid Credentials")

}

}

return(

<div className="card">

<h2>Login</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button type="submit">Login</button>

</form>

</div>

)

}

export default Login