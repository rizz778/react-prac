import { useState } from 'react'
import './App.css'
import Greetings from './components/Greetings'
import Todo from './components/todo/Todo'
import Form from './components/formSubmission/Form'
import Event from './components/eventHandling/Event'
import Lists from './components/lists/Lists'
function App() {
  const [count, setCount] = useState(0)
  // React application is made up of components
  // A component is an independent reusable piece of code

  // JSX Javascript XML
  // use className instead of class

  // Props are properties pass data from parent to child components. Props are read only

  // state is managed inside the component when ever a state changes component rerenders
  // props are read only state can be updated
  return (
    <>
      {/* <button onClick={() => setCount(count + 1)}>
        {count}
      </button>
      <Todo /> */}
      {/* <Event /> */}
      {/* <Form /> */}
      <Lists />
    </>
  )
}

export default App
