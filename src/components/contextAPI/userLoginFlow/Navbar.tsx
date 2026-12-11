import React, { useContext } from 'react'
import Login from './Login';
const Navbar = () => {
    const user = useContext(AuthContext);

    return (
        <>
            <ul>
                <li>
                    {user ? user.name : <Login />}
                </li>
                <li>Home</li>
                <li>About Us</li>
                <li>Careers</li>
            </ul>
        </>
    )
}

export default Navbar