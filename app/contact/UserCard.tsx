type UserCardProps = {
    name: string;
    age:number;
}

export default function UserCard(props: UserCardProps){
    return(
        <div>
            <h1>{props.name}</h1>
            <h2>{props.age}</h2>
        </div>
    )
}