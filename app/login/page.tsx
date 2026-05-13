"use client"

import { useRouter } from "next/navigation";
import { useState } from "react";


export default function Login() {
     const router = useRouter();
    const [message, setmessage] = useState("");
    async function handleSubmit(e:any){
           

        e.preventDefault();

        const formData = new FormData(e.currentTarget)
        const name = formData.get("email")
        const password = formData.get("password")
        console.log(name)

        const res = await fetch("http://localhost:8080/api/login",{method:"POST", 
            headers:{
                "Content-Type":"application/json",
            },

            body:JSON.stringify({
                email: name,
                password:password,
            }),       
    }

)
   if(res.ok){
    const final = await res.text()
    setmessage(final)
   }  

}

    return (
        <div className="container">
            <div className="box">
                <h2>Login</h2>

                <form onSubmit={handleSubmit}>
                    <input type="email" placeholder="Username" name = "email"/>
                    <input type="password" placeholder="age" name = "password"/>
                    <button type="submit">Login</button>
                </form>
                <h1>{message}</h1>
            </div>

            <style jsx>{`
                .container {
                    height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background: #f4f4f4;
                }

                .box {
                    width: 300px;
                    padding: 20px;
                    background: white;
                    border-radius: 10px;
                    box-shadow: 0 0 10px rgba(0,0,0,0.1);
                }

                h2 {
                    text-align: center;
                    margin-bottom: 20px;
                }

                input {
                    width: 100%;
                    padding: 10px;
                    margin: 10px 0;
                    border: 1px solid #ccc;
                    border-radius: 5px;
                }

                button {
                    width: 100%;
                    padding: 10px;
                    background: #0070f3;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                }

                button:hover {
                    background: #005ad1;
                }
            `}</style>
        </div>
    );
}