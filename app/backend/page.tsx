type MessageResponse = {
    message: string;
}



async function getMessage():Promise<string[]> {

    const res = await fetch ("http://localhost:8080/api/information")
   

    const data = await res.json()
    return data;
}

export default async function Backend() {
    const items = await getMessage();
    return (
        <div>
            {items.map((okay,index)=>(
                <li key={index}>{okay}</li>
            ))}
        </div>
    )
}