import logo from './logo.svg';
import { useState } from 'react';
import './App.css';

function App() {
  let [counter, setCounter] = useState (15)
  // let counter = 15
  const addVlaue=()=>{
     if (counter < 20) {
    console.log("Clicked", counter);
    counter = counter + 1
    setCounter(counter)
    }else{
      console.log("Counter value is less than 20")
    }
  }
  const removeValue = ()=>{
    if (counter > 0) {
    setCounter(counter-1)
    }else{
      console.log("Counter value is greater than 0")
    }
  }
    return (
    <div className="App">
   <h1>Code Aur React </h1>
<h2>Counter value: {counter}</h2>
<br/>
<button onClick={addVlaue}>Add Value {counter}</button>
<button onClick={removeValue}>Remove Value</button>
    </div>
  );
}

export default App;
