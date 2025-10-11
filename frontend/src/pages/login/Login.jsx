import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom';
import "./login.scss"
import Useauthstore from '../../Authstore/useAuthStore';
import { GiUnfriendlyFire } from "react-icons/gi";

const Login = () => {
  const [Form, SetForm] = useState({
    email: "",
    password: ""
  });

  const { login } = Useauthstore();

  const handlelogin = (e) => {
    e.preventDefault();
    login(Form);
  }

  const handlesubmit = (e) => {
    console.log(e.target.value)
    SetForm({ ...Form, [e.target.name]: e.target.value })
  }
  return (
    <div className='container'>
      <div style={{ display: 'flex', flexDirection: 'row' }} className="full-display">
        <div className="left-display" style={{display:'flex', flexDirection:"column", justifyContent:'center',alignItems:"center"}}
         >
          <GiUnfriendlyFire style={{color:'white',fontSize:"6rem"}} />
         <h1 style={{color:"white", fontSize:"5rem",fontWeight:'300'}}>GUFF_GAFF</h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }} className="right-display">
          <form >
            <div className="header"> <h1 style={{ fontSize: "2rem", fontWeight: "400" }}> Login</h1></div>

            <div className="input-container">
              <div className="input">
                <label htmlFor="">Email</label>
                <input type="email" name='email' placeholder='Enter your email' onChange={handlesubmit} />
              </div>

              <div className="input">
                <label htmlFor="">password</label>
                <input type="password" name='password' placeholder='Enter your password' onChange={handlesubmit} />
              </div>
              <div className="button" onClick={handlelogin}>
                <button type='submit'>login</button>
              </div>
            </div>
            <div className="bottom"> <p style={{color:"white"}}>Don't have account? <Link to="/signup" style={{ color: "blue" }}>signup</Link> </p></div>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
