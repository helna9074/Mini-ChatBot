import React from 'react'
import userIcon from './Assets/user.png'
import robotIcon from './Assets/robot.png'
import './App.css'
function Message({message}) {
    
  return (
    <div>
     {message.map((msg,index)=> (
        <div key={index} 
          className={`msg-row ${msg.sender==='user'?'user':'robot'}`}>
          
           {msg.sender==='robot'&&
          (<img src={robotIcon}alt="" width={40}/>)
            }
        
          <span className="message">{msg.text}</span>
           {msg.sender==='user'&&(
          <img src={userIcon} alt='' width={40}/>)
         }
         
           
        </div>
      ))
    }
    </div>
  )
   
           
             

}

export default Message
