import react from "react";
import Counter from "./component/Counter";
import DynamicInput from "./component/DynamicInput";
import ToDo from "./component/ToDo";


function App() {
  return (
    <div >
      <h1>Counter App</h1>
      <Counter /> 
      <DynamicInput />  
      <ToDo />
    </div>
  );
}

export default App;
