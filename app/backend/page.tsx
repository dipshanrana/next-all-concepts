type MessageResponse = {
    message: string;
}



async function getMessage():Promise<MessageResponse> {

    const res = await fetch ("http://localhost:8080/api/information")
   

    const data = await res.text()
    return {message:data};
}

export default async function Backend() {
    const data = await getMessage();
    return (<h1>{data.message}</h1>)
}