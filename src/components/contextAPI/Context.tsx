import React, { createContext } from 'react'
import { ChildComponent } from './ChildComponent';
const Context = () => {
    const UserContext = createContext(null);
    const user = {
        id: 1,
        name: "Suvir",
        age: 16
    }
    return (
        <UserContext.Provider value={user}>
            <ChildComponent />
        </UserContext.Provider>
    )
}

export default Context