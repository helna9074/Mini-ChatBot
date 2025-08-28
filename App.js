
import Search from './Search'
import Message from './Message'
import { useState } from 'react';
import './App.css'


function App() {
  const [message,setMessage]=useState([]);
  const [step,setStep]=useState(0);
  const replies=[
    "Hello!how can i help you?",
     "Today is 26th August",
     "Sure. you got tail",
     "Anything else ? Feel free to ask."
  ]

  const handler=(text)=>{
    if(!text.trim()) return ;
    setMessage((prev)=>[
      ...prev,
      {sender:"user",text},
    ]);
    setTimeout(()=>{
      setMessage((prev)=>[
        ...prev,
        {sender:'robot',text:replies[step]}
      ])
     setStep((prevstep)=>(prevstep+1)%replies.length)
    },2000)
  
  }


  
  return (
  <div className="outer-div">
    <Search onsend={handler}/>
    <Message message={message}/>
    

  </div>
  );
}

export default App;
