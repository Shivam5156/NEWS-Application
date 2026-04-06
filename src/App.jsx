import Navbar from './components/Navbar'
import './App.css'
import NewsBoard from './components/NewsBoard'
import { useState } from 'react'


function App() {

  const[category , setCategory] = useState(["General"])

  return (
    <div>
      <Navbar setCategory={setCategory}/>
      <NewsBoard category={category}/>

    </div>
  )
}

export default App
