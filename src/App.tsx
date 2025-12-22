
import './styles.css'
// Import the newly created, strongly-typed components
import Greeting from './components/Greeting'
import Counter from './components/Counter'

function App() {


  return (
    <div className="app">
      {/* Demonstrate the typed Greeting component.
          Passing a string for 'name' satisfies its TypeScript contract */}
      <Greeting name="Nicolletta" />

      {/* Demonstrate the typed Counter class component.
          It manages its own numeric 'count' state and increments on click */}
      <Counter />
    </div>
  )
}

export default App
