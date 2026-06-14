import React from 'react';
import {useState} from 'react';

function ToDo(){


    const [toDo , setTodo]=useState("");
    const [toDoList , setTodoList]=useState([]);

    function addToDo(){
        if(toDo.trim() !== ""){
            // setTodoList([...toDoList, toDo]);
                        setTodoList([ toDo ,...toDoList]);
            setTodo("");
        }

    }

    function deleteToDo(index){
        // setTodoList([]);
        const newlist=toDoList.filter((item,i)=>i!==index);
setTodoList(newlist);
    }

    return(
        <div>
        <div>To Do List Component</div>
        <input type ="text" placeholder="Enter To Do List" onChange={(e)=>setTodo(e.target.value)} value={toDo}></input>
        <ul>    
            {toDoList.map((item,index)=>
            <li key={index}>{item} 
               <button onClick={() => deleteToDo(index)}>Delete</button></li>)}
        </ul>
        <button onClick={addToDo}>Add To Do</button>
        <button onClick={deleteToDo}>Delete To Do</button>
        </div>
    )
}
 
export default ToDo;