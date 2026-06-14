import { useState } from "react";



function Counter(){

const [count,setCount]=useState(0);
const min=0 ;
const max=10;

function increment(){
    if(count<max){
setCount(count+1);
    }
 }

function decrement(){
if(count>min){
setCount(count-1);
}
}

function reset(){
setCount(0);
}

    return(
        <div>
        <div>counter </div>
        <h2>{count}</h2>
        <button onClick={increment} disabled={count===max}>increment the counter</button>
        <button onClick ={decrement} disabled={count===min}>decrement the counter</button>
        <button onClick={reset}>reset the counter</button>
        </div>
    )
 }

 export default Counter;