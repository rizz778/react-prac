import { useState, useEffect } from 'react'

function Chat({ sessionId }) {

    const [messages, setMessages] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    // first fetch the older messages
    // then open a ws session 
    useEffect(() => {

        async function fetchMessages() {
            try {
                setLoading(true)
                const response = await fetch(`http://localhost:8000/sessions/${sessionId}`)
                if (!response) {
                    throw new Error("Failed to fetch data")
                }
                const data = await response.json()
                setMessages(data)
                setLoading(false)
            } catch (error) {
                setError(error.message)
            }
        }
        fetchMessages()
    }, [sessionId])

    useEffect(() => {
        const socket = new WebSocket(
            `wss://api.example.com/chat/${sessionId}`
        );

        socket.onmessage = (event) => {
            const message = JSON.parse(event.data)
            setMessages(prev => [...prev, message])
        }

        return () => {
            socket.close();
        }
    }, [sessionId])
    return (
        <div>Chat</div>
    )
}

export default Chat