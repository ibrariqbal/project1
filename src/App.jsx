import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import React from 'react'
import './App.css'

/* 
 https://fakestoreapi.com/products */
function App() {

  const [fake ,setfake]=useState([])
  const [loading, setlaoding]=useState(false)
 
 useEffect(()=>{

  const fetchData=async()=>{
    try {
      const response=await fetch('https://fakestoreapi.com/products ')
      const actualdata= await response.json()
    } catch (error) {
      setlaoding(error)
    } finally{
      setlaoding(false)
    }
  } 

  fetchData();

 },[])

if (loading){
  <h1>Loading....</h1>
}


  return (
    <>
          <h2>Fake Api Store </h2>
          <div className="container">
            {
              fake.map((values)=>{
                return(
                  <>
                  <div className="box">
              <div className="content">
                <img src={values.image} alt="" />
                <h5>{values.title}</h5>
                <p className='p1'>{values.description}</p>
                <p>{values.price}</p>
              </div>
              
            </div>
            
                  </>
                )
              })
            }
            
            
             
          </div>
    </>
  )
}

export default App
 