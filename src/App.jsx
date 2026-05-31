import { useState, useEffect } from 'react'
import './App.css'
import Card from './Components/Card.jsx'

export default function App(){
  return (
    <>
      <div className = "flex justify-center items-center h-screen">
        <Card />
      </div>
    </>
  )
}