import react from 'react'
import Card from './components/Card'
import data from './data/data'
import './App.css'

function App() {

  return (
    <div className="App">
      <Card {...data[0]} />
      <Card {...data[1]} />
    </div>
  )
}

export default App
