import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'

function App() {
  const [fort, setfort] = useState([])

  useEffect(()=>{
  axios.get('/api/fortquotes')
  .then((response)=> {
    setfort(response.data)
  })
  .catch((error)=>{
    console.log(error);
    
  })
})
  return (
    <>
      
      <h1>Create React vite app</h1>
      <p>FORT INFORMATION :{fort.length}</p>
    
      {
          fort.map((fort,index)=>(
            <div key={fort.id}>
              <h2>{fort.fortName}</h2>
              <p>{fort.quote}</p>
              </div>
          ))
      }
    </>
  )
}

export default App
