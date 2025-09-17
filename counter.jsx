
import { useState } from "react";

function Counter (){
    const [counter, setCounter] = useState(0)
    const [message, setMessage] = useState("")

    function increment() {
        if (counter <=9) {
             setCounter(counter + 1);
            setMessage("You are allowed to increment to 10 only ");
            setTimeout(() =>{
                setMessage("")
            }, 3000)
            return ;
        }
       
    }

    function decrement() {
        if (counter > 0) {
             setCounter(counter - 1);
        }
       
    }
    function reset() {
       setCounter(0); 
    }

    return (
        <div>
           
        <h1>Counter:{counter}</h1>
        <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>
        <button onClick={reset}>reset</button><br />
        {message && (
            <span>{message}</span>
        )}
        </div>
    )
}

export default Counter ;