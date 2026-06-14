import { useState } from "react";

function DynamicInput() {
const [count, setCount]=useState(0);
 const [min, setMin]=useState(0);
 const [max, setMax]=useState(10);



 function increment(){
if (count<max){
setCount(count+1);
}

 }

function decrement(){   
if(count>min){
setCount(count-1);

}
}
function reset (){
setCount(min);
}

return (
    <div>
<div>Counter </div>
<div>Min
<input type ="number" value ={min} onChange={e=>setMin(Number(e.target.value))}></input>
</div>
<div>Max
<input type ="number " value ={max} onChange={e=>setMax(Number(e.target.value))}></input>
</div>
<h2>{count}</h2>
<button onClick={increment} disabled={count===max}>increment the counter</button>
<button onClick ={decrement} disabled={count===min}>decrement the counter</button>
<button onClick={reset}>reset the counter</button>

</div>
)
}

export default DynamicInput;


// import { useState } from "react";

// function Counter() {
//   const [count, setCount] = useState(0);
//   const [min, setMin] = useState(0);
//   const [max, setMax] = useState(10);

//   function increment() {
//     if (count < max) {
//       setCount(prev => prev + 1);
//     }
//   }

//   function decrement() {
//     if (count > min) {
//       setCount(prev => prev - 1);
//     }
//   }

//   function reset() {
//     setCount(min);
//   }

//   function handleMinChange(e) {
//     const value = Number(e.target.value);
//     setMin(value);
//   }

//   function handleMaxChange(e) {
//     const value = Number(e.target.value);
//     setMax(value);
//   }

//   return (
//     <div>
//       <h1>Counter</h1>
//       <h2>{count}</h2>

//       <div>
//         Min:
//         <input type="number" value={min} onChange={handleMinChange} />
//       </div>

//       <div>
//         Max:
//         <input type="number" value={max} onChange={handleMaxChange} />
//       </div>

//       <button onClick={increment} disabled={count === max}>
//         Increment
//       </button>

//       <button onClick={decrement} disabled={count === min}>
//         Decrement
//       </button>

//       <button onClick={reset}>
//         Reset
//       </button>
//     </div>
//   );
// }

// export default Counter;