import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom';
import "./signup.scss"
import Useauthstore from '../../Authstore/useAuthStore';
import { GiUnfriendlyFire } from "react-icons/gi";

const Signup = () => {
  const [Form, SetForm] = useState({
    firstname: "",
    email: "",
    password: ""
  });

  const { sign } = Useauthstore();

  const handlelogin = (e) => {
    e.preventDefault();
   sign(Form);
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
          <div style={{width:"100%",maxWidth:"300px"}} className="title"><h1 style={{color:"white", fontSize:"5rem",fontWeight:'300'}}>GUFF_GAFF</h1></div>
         
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }} className="right-display">
          <form >
            <div className="header"> <h1 style={{ fontSize: "2rem", fontWeight: "400" }}> signup</h1></div>

            <div className="input-container">
              <div className="input">
                <label htmlFor="">Name</label>
                <input type="text" name='name' placeholder='Enter your name' onChange={handlesubmit} />
              </div>
              <div className="input">
                <label htmlFor="">Email</label>
                <input type="email" name='email' placeholder='Enter your email' onChange={handlesubmit} />
              </div>

              <div className="input">
                <label htmlFor="">password</label>
                <input type="password" name='password' placeholder='Enter your password' onChange={handlesubmit} />
              </div>
              <div className="button" onClick={handlelogin}>
                <button type='submit'>Signup</button>
              </div>
            </div>
            <div className="bottom"> <p style={{color:"white"}}>Already have account? <Link to="/login" style={{ color: "blue" }}>login</Link> </p></div>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Signup
