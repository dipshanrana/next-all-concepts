"use client"


import "./Register.module.css"

import { useState } from "react"

export default function page(){
       
        const [error, setError] = useState("");

        const [message, setMessage] = useState<any>(null);
        
        
    async function handleSubmit(e:any){
        e.preventDefault()

        const formData = new FormData(e.currentTarget)
        const email = formData.get("email")
        const name = formData.get("fullname")
        const password = formData.get("password")
        const confirmPassword = formData.get("confirm-password")
 

        if(password !== confirmPassword){
            setError("Passwords do not match")
            return;
        }
        else{
            setError("")
        }

        const response = await fetch("http://localhost:8080/api/register",{method: "POST",
          headers:{
            "Content-Type":"application/json",
          },
          body:JSON.stringify({
           name:name,
           email:email,
           password:password,

          })

        } )

        const data = await  response.json()
        setMessage(data)

    }

    return (
        <div className="container">

      <form className="register-form" onSubmit={handleSubmit}>

        <h1>Register</h1>

        <div className="input-group">
          <label>Full Name</label>
          <input name="fullname" type="text" placeholder="Enter your name" />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input type="email" name="email" placeholder="Enter your email" />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" name="password" placeholder="Enter password" />
        </div>

        <div className="input-group">
          <label>Confirm Password</label>
          <input type="password" name="confirm-password" placeholder="Confirm password" />
        </div>
        <div>
          <label>Confirm password 2</label>
          <input type="text" name="confirm-password2" placeholder="please reconfirm your password" />
        </div>
        <button  type="submit">Register</button>

        {error && <p style = {{color:"red"}}>{error}</p>}
       {message && 
      <div>
        <h1>{message.name}</h1>
        <h1>{message.email}</h1>
      </div>
      }
        <h1></h1>
      </form>

    </div>
    )

}