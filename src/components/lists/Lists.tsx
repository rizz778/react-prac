import React, { useState } from 'react'

const Lists = () => {
    const [show, setShow] = useState(false);
    const users = [
        { id: 1, name: "Rahul" },
        { id: 2, name: "Priya" },
        { id: 3, name: "Aman" }
    ];
    if (show) {
        return (
            <p>Suvir</p>
        )
    }
    return (
        <div onClick={() => { setShow(true) }}>
            Click
        </div>
        // <div>
        //     {users.map(user => (
        //         // react needs to identify individual components in a list between renders
        //         <p key={user.id}>{user.name}</p>
        //     ))}
        // </div>
    )
}

export default Lists