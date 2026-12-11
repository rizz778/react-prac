import React from 'react'

const Event = () => {
    // we can use useEffect hook to get user list
    const users = [{
        id: 1,
        Name: "Suvir"
    }, {
        "id": 2,
        "Name": "Gurman"
    }]

    function handleDelete(id) {
        console.log(id)
    }
    return (
        <>
            {users.map(user => (
                <>
                    <div>{user.Name}</div>
                    <button onClick={() => handleDelete(user.id)}>Delete</button>
                </>
            ))}
        </>
    )
}

export default Event