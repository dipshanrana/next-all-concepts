"use client"

import { useRouter } from "next/navigation";


export default function Login() {
     const router = useRouter();

    async function handleSubmit(e:any){
           

        e.preventDefault();

        const formData = new FormData(e.currentTarget)
        const name = formData.get("name")
        const password = formData.get("password")
        console.log(name)

        const res = await fetch("http://localhost:8080/api/login",{method:"POST", 
            headers:{
                "Content-Type":"application/json",
            },

            body:JSON.stringify({
                name:name,
                age:password,
            })    ,       
    }
)
      if(res.ok){
        router.push("/backend")
        }  

}

    return (
        <div className="container">
            <div className="box">
                <h2>Login</h2>

                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Username" name = "name"/>
                    <input type="number" placeholder="age" name = "password"/>
                    <button type="submit">Login</button>
                </form>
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