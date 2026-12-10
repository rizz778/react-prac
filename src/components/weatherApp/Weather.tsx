
import { useState, useEffect } from 'react'

const UserData = ({ userId }) => {

    const [data, setData] = useState([])
    const [error, setError] = useState("")

    useEffect(() => {

        async function fetchWeatherData() {
            try {
                setError("")

                const response = await fetch(
                    `http://localhost:8000/${userId}`
                )

                if (!response.ok) {
                    throw new Error("Failed to fetch user data")
                }

                const result = await response.json()
                setData(result)
            }
            catch (error) {
                setError(error.message)
            }
        }

        fetchWeatherData()

    }, [userId])

    return (
        <>
            {error && <div>{error}</div>}

            <div>
                {data.map(e => (
                    <div key={e.id}>
                        <span>{e.name}</span>
                        <span>{e.email}</span>
                    </div>
                ))}
            </div>
        </>
    )
}

export default UserData
