"use client"

import UserCard from "./UserCard"
import { useState , useEffect } from "react";
function messaging(okay:string) {
return "fine";
}

async function fetchInformation(){
   const messages = await fetch("http://localhost:8080/api/details")
   const okay = await messages.json();
   return okay;
}



async function createUser(){
    const token = "abc123"
    const res = await fetch ("http://localhost:8080/api/login",{
        method: "POST",
        headers: {
            "Content-Type":"application/json",
            Authorization:`Bearer ${token}`,
        },
        body: JSON.stringify({
            name:"Dipshan",
            age:19,
        }),
    }); 
    const message = await res.json();
    return message;
}
  export default function Contact() {
    const information = messaging("okay");
    const [message, setMessage] = useState("");
    const [token, setToken] = useState("");
    const [name, setName] = useState("");
    const [message1,setMessage1] = useState("");
    const [message2,setMessage2] = useState("")
    const [message3,setMessage3] = useState("")

    useEffect(() => { 
        async function load(){
        const data = await fetchInformation();
        setMessage1(data.name)
        setMessage2(data.working)
      }
    load();
    },[]);

    const handleClick =async ()=>{
        const result = await createUser();
        setMessage(result.message);
        setToken(result.token);
        setName(result.name)
        localStorage.setItem("token",token);
    }

    return( <div>
        <UserCard name = "dipshan" age ={22}/>
       {information}
       <button onClick={handleClick}>click here</button>
     <p>  {message}</p> 
     <p>{token}</p>
     <p>{name}</p>
     <p>{message1}</p>
     <p>{message2}</p>
     </div>)
}