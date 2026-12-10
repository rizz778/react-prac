
import { useState, useEffect } from 'react'

const UserData = ({ userId }) => {

    const [data, setData] = useState([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)
    useEffect(() => {

        async function fetchWeatherData() {
            try {
                setError("")
                setLoading(true)
                const response = await fetch(
                    `http://localhost:8000/${userId}`
                )

                if (!response.ok) {
                    throw new Error("Failed to fetch user data")
                }

                const result = await response.json()
                setData(result)
                setLoading(false)
            }
            catch (error) {
                setError(error.message)
                setLoading(false)
            }
        }

        fetchWeatherData()

    }, [userId]) // run this hook each time userID changes

    if (loading) {
        <p>Loading...</p>
    }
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
