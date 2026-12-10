import { useState } from "react"


function Greetings() {
    const [name, setName] = useState("Suvir")
    return (
        <>
            <div>{name}</div>
            <button onClick={() => { setName("Rahul") }} />
        </>
    )
}

export default Greetings