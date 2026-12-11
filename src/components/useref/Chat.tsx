import React, { useRef, useEffect, useState } from 'react'

function Chat({ sessionId }) {
  const websocketRef = useRef(null)

  const [input, setInput] = useState("")
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // useEffect hook for fetching chat messages
  useEffect(() => {
    async function fetchMessages() {
      try {
        setLoading(true)
        const response = await fetch('')
        if (!response) {
          throw new Error("Failed to fetch messages")
        }
        const data = await response.json()
        setMessages(data)
        setLoading(false)
      } catch (error) {
        setError(error)
      }
    }
    fetchMessages()


  }, [sessionId])

  // useEffect hook for intiating websocket connection with 
  // the backend
  useEffect(() => {
    const ws = new WebSocket(
      ``
    )
    websocketRef.current = ws

    ws.onopen = () => {
      console.log("Websocket Connected")
    }

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)

      setMessages(prev => [...prev, data])
    }

    ws.onerror = () => {
      setError("Websocket connection ")
    }

    ws.onclose = () => {
      console.log("Websocket is connected")
    }

    return () => { // cleanup function
      ws.close()
      websocketRef.current = null
    }
  }, [sessionId])


  // handle sendmessage
  function handleSend() {
    if (!input.trim()) return

    const ws = websocketRef.current

    if (!ws || ws.readyState !== WebSocket.OPEN) {
      setError("WebSocket is not connected")
      return
    }

    ws.send(JSON.stringify({
      text: input,
      sessionId
    }))

    setInput("")
  }

  if (loading) {
    <p>Loading</p>
  }

  if (error) {
    <p>{error}</p>
  }

  return (
    <>
      {messages.map(message => (
        <div key={message.id}>
          {message.role}
          {message.text}
        </div>
      ))
      }
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={handleSend}>Send</button>
    </>
  )
}

export default Chat