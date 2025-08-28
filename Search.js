import React from 'react'
import { useState } from 'react'
import './App.css'
function Search({onsend}) {
    const[input,setInput]=useState("")
    const sendMessage=()=>{
        if(!input.trim()) return;
        onsend(input)
        setInput("");
    }
  return (

    <div className='search-div'> 
      <input 
      placeholder='chat with ChatBot'
      value={input}
      onChange={(e)=>setInput(e.target.value)}
      name="input-field"/>
      <button onClick={sendMessage}>Send</button>
    </div>
  )
}

export default Search
