import { useState } from 'react'

// Approach
// we are going to show todo we will have functions
// Add a Todo
// remove a Todo
// check a Todo
// whenever state changes it schedules rerendering of the component
function Todo() {
    const [todos, setTodo] = useState([])
    const [input, setInput] = useState("")

    // ADD A TODO
    function add() {
        if (!input.trim) {
            return; // if input function is empty simply return
        }

        setTodo(
            prev => ([...prev, {
                id: Date.now(),
                text: input,
                completed: false
            }]));

        setInput("") // undo the input

    }

    // update a todo
    function update(id) {
        setTodo(
            prev => prev.map(todo => todos.id === id
                ? { ...todo, completed: !todo.completed } : todo
            )
        );
    }

    function remove(id) {
        setTodo(
            prev => prev.filter(todo => todo.id !== id)
        )
    }
    return (
        <>
            <div>
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)} />
            </div>

            <button onClick={add}>Add</button>
            {todos.map(todo => (
                <div key={todo.key}>
                    <span>{todo.text}</span>
                    <button onClick={() => remove(todo.id)}>Remove</button>


                    <button onClick={() => update(todo.id)}>Toggle</button>
                </div>
            ))}
        </>
    )
}

export default Todo