import React from 'react'
import { useState} from 'react'
import {useNavigate} from 'react-router-dom'

const Login = () => {

const [Credentials, setCredentials] = useState({email:"", password:""})

let navigate = useNavigate();//this will redirect the user to home(main) page.

const submitLogin = async (e) => {
    e.preventDefault();//prevents the default browser refresh.
    const response = await fetch("", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: Credentials.email,
            password: Credentials.password,})
    });
    const json = await response.json();
    console.log("Backend response", json);

    if (json.success) {
        localStorage.setItem("token", json.auth_token);
        navigate("/");
    }
    else{
        alert("invalid credentials");
    }
}

const onChange = (e) => {
    setCredentials({...Credentials, [e.target.name]: e.target.value})
}

  return (
    <div>
         <div className='container mt-5'>
      <div className="mb-3 form_container">
  <label htmlFor="exampleFormControlInput1" className="form-label">Email address</label>
  <input type="email" className="form-control" id="email" name = "email" onChange = {onChange} placeholder="name@example.com" value={Credentials.email}/>
</div>
<div className="mb-3 form_container">
<label htmlFor="inputPassword5" className="form-label">Password</label>
<input type="password" id="password" className="form-control" onChange = {onChange} aria-describedby="passwordHelpBlock" name="password" value={Credentials.password}/>

<button type="button" className="btn btn-primary mt-4" onClick={submitLogin} style={{backgroundColor:"#2bbe71", border:"none"}}>Log In</button>
    </div>
</div>
    </div>
  )
}

export default Login
