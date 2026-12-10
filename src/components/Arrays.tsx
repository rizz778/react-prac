
import { useState } from 'react'

function Arrays() {
    const [items, setItems] = useState([])

    return (
        <>
            <button onClick={() => {
                setItems(prev => [...prev, "Apple"])
            }}>
                Add
            </button>

            <button onClick={() => {
                setItems(prev => prev.filter(item => item !== "Apple"))
            }}>
                Remove
            </button>

            {items.map((item, index) => (
                <p key={index}>{item}</p>
            ))}
        </>
    )
}

export default Arrays
