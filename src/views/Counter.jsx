import { useEffect, useState } from "react"

export default function Counter(){
    const [count , setCount] = useState(0);
    const [countX , setCountX] = useState(0);

    const handleIncCount = () => {
        setCount(currCount => currCount +1);
    }
    const handleIncCountX = () => {
        setCountX(currCount => currCount +1);
    }

    // 1 . without dependencies
    useEffect(function printSomething(){
        console.log('this is rendered using first use effect')  ; 
        // this is run every time when every component is render or rerender
    })

    // 2. with empty dependencies arr
    useEffect(function printSomething(){
        console.log('this is rendered using second use effect')  ; 
        // this is run only one time when a component initialy rendered for first time.
    },[]);

    //3 with dependencies arr value
    useEffect(function printSomething(){
        console.log('this is rendered using third use effect')  ; 
        // this only render when their is change in the value of state variable countX that is pass to dependecies array.
    },[countX]);

    return (
        <div>
            <h1>Counter:{count}</h1>
            <button onClick={handleIncCount}>count +1</button>
            <br/>
            <br/>
            <h1>CounterX:{countX}</h1>
            <button onClick={handleIncCountX}>count +1</button>
        </div>
    )
}