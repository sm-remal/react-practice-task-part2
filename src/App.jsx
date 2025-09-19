import { Suspense } from 'react'
import './App.css'
import StateEvent from './components/Task1/StateEvent'
import Rendering from './components/Task2/Rendering'
import Fetching from './components/Task3/Fetching'

function App() {

  const loadData = async () => {
    try{
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      return response.json()
    }
    catch{
      console.log("Error Happened!!")
    }
  }

  return (
    <>
    <StateEvent></StateEvent>
    <Rendering></Rendering>
    <Suspense fallback = {<h2>Loading...</h2>}>
      <Fetching loadData = {loadData()}></Fetching>
    </Suspense>
    </>
  )
}

export default App
