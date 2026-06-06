import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { getOneVideo } from './api'

function App() {
  

  return (
    <div>
      <h1>Welcome to MeTube!</h1>
      <video controls src='http://localhost:8080/getOneVideo/999995'></video>
    </div>
  )
}

export default App
