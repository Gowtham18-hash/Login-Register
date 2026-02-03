import { useState } from "react"
import 'bootstrap/dist/css/bootstrap.min.css'
import { Link } from "react-router-dom";
import axios from 'axios'   
export default function signUp() {

    const [name,setName]=useState()
    const [email,SetEmail]=useState()
    const [password,setPassword]=useState()
    const handleSubmit=(e)=>{
        e.preventDefault()
        axios.post('',{name,email,password})
        .then(result=>console.log(result))
        .catch(err=>console.log(err))
    }
    return (
        <>
            <div className="d-flex jsutify-content align-items-center bg-secondary vh-100" >
                <div className="bg-white p-3 rounded w-25">
                    <h2>Register</h2>
                    <form 
                    action="POST"
                    onSubmit={handleSubmit}
                    >
                        <div className="mb-3">
                            <label htmlFor="email">
                                <strong>Name</strong>
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                autoComplete="off"
                                name="email"
                                className="form-control rounded-0"
                                onChange={(e)=>setName(e.target.value)}
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email">
                                <strong>Email</strong>
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your email"
                                autoComplete="off"
                                name="email"
                                className="form-control rounded-0"
                                onChange={(e)=>SetEmail(e.target.value)}
                             />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email">
                                <strong>Password</strong>
                            </label>
                            <input
                                type="password"
                                placeholder="Enter your password"
                                name="email"
                                className="form-control rounded-0"
                                onChange={(e)=>setPassword(e.target.value)} 
                            />
                        </div>
                        <button type="submit"
                         className="btn btn-success w-100 rounded-0"
                         
                         >
                            Register
                        </button>
                    </form>
                    <p>Already have an account?</p>
                    <button to='/login' 
                    className="btn btn-default border w-100 bg-light rounded-0">
                        Login
                    </button>
                </div>
            </div>
        </>
    )
}

