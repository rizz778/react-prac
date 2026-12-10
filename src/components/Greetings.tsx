import { useState } from "react"

// const [state,useState]=useState(InitialValue)
// state => current state
// useState function to update state

function Greetings() {
    const [name, setName] = useState("Suvir")
    const [count, setCount] = useState(0)
    const [user, setUser] = useState({
        name: "Suvira",
        age: 22
    })
    // (prev=>[...prev,newItem])
    return (
        <>
            <div>{name}</div>
            <button onClick={() => { setName("Rahul") }} />
            <div>{count}</div>
            <button onClick={() => {
                setCount(prev => prev + 1)
                setUser(prev => ({
                    ...prev,
                    age: 23
                }))
            }} />


        </>
    )
}

export default Greetings