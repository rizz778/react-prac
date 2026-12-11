import React, { useState } from 'react'

const Event = () => {
    // we can use useEffect hook to get user list
    const [name, setName] = useState("")
    function handleChange(e) {
        setName(e.target.value)
        console.log(name)
    }
    return (
        <>
            <input value={name} onChange={(e) => handleChange(e)} />
        </>
    )
}

export default Event