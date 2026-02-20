import { useState } from 'react'
import './App.css'
import Hero from './components/Hero.jsx'
import Test from './components/Test.jsx'

function App() {

  return (
    <main className='
    relative min-h-screen w-screen overflow-x-hidden
    '>
      <Hero />
      <Test />
    </main>
  )
}

export default App
