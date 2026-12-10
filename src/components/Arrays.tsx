import useState from 'react'

function Arrays() {
    const [items, setItems] = useState([])
    return (
        <>
            <button onClick={() => { setItems(prev => [...prev, "Apple"]) }}>Add</button>
            <button onClick={prev => prev.filter(item => item !== "Apple")}>Remove</button>
        </>
    )
}

export default Arrays