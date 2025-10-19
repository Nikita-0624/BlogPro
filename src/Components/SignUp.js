import React from 'react'
import {useState} from "react"
import {useNavigate} from "react-router-dom"

const SignUp = () => {
    const [Credentials, setCredentials] =useState({
        name: "", email:"", password:"", confirmPassword:""});
        const navigate = useNavigate();

        const handleSubmit = async(e) => {
            e.preventDefault();

            if (Credentials.password !== Credentials.confirmPassword){
                alert("passwords does not match");
                return;
            }

            const response = await fetch("http://localhost:5000/api/auth/createuser", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name: Credentials.name, email: Credentials.email, password: Credentials.password })
            });

            const json = await response.json();
            console.log(json);

            if (json.success) {
                // Store auth token and redirect to home
                localStorage.setItem("token", json.auth_token);
                navigate("/");
            } else {
                alert(json.error);
            }
        };

        const onChange = (e) => {
            setCredentials({ ...Credentials, [e.target.name]: e.target.value });
        };

        return (
            <div className="container mt-5 form_container">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">Name</label>
                        <input type="text" className="form-control" id="name" name="name" onChange={onChange} required />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email address</label>
                        <input type="email" className="form-control" id="email" name="email" onChange={onChange} required />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="password" className="form-control" id="password" name="password" onChange={onChange} required minLength={5} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                        <input type="password" className="form-control" id="confirmPassword" name="confirmPassword" onChange={onChange} required minLength={5} />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{backgroundColor:"#2bbe71",  border:"none"}}>Sign Up</button>
                </form>
            </div>
        );
    };

export default SignUp;

