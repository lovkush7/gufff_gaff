import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom';

const Login = () => {
  const [Form , SetForm] =  useState("");

  const handlesubmit = (e)=>{
e.preventDefault();
  }
  return (
    <div className='container'>
     <div className="full-display">
      <div className="left-display">
   <p>as</p>
      </div>
      <div className="right-display">
        <form >
          <h2>Login</h2>
          <div className="input-container">
          <div className="input">
            <label htmlFor="">Name</label>
            <input type="text" name='name' placeholder='Enter your name' onChange={handlesubmit} />
          </div>
          
          <div className="input">
            <label htmlFor="">password</label>
            <input type="password" name='password' placeholder='Enter your password' onChange={handlesubmit} />
          </div>
          <div className="button">
            <input type="submit" value={"login"} />
          </div>
          </div>
          <p>Don't have account <Link to="/signup">signup</Link> </p>
        </form>
      </div>
     </div>
    </div>
  )
}

export default Login
