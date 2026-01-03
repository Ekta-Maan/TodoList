import { useState } from "react"
import {v4 as uuidv4} from "uuid"
import "./TodoList.css"


export default function TodoList(){
    let [todos,setTodos] = useState([{task:"sample task",id:uuidv4(),isDone:false}]);
    let [newTodo,setNewTodo] = useState("");
    let addNewTask = () => {
    setTodos((prevTodos) => {
        return[...prevTodos,{task:newTodo,id:uuidv4(),isDone:false}]
    });
    setNewTodo("");
}
let updateTodoValue = (event) => {
   setNewTodo(event.target.value)

}
let deleteTodo = (id) => {
setTodos( (prevTodos) =>  prevTodos.filter((todo) => todo.id != id))
}
let markAllDone = () => {
  setTodos((prevTodos) =>
    prevTodos.map((todo) => ({
     
        ...todo,
      isDone:true,
      }))
    );
 
};
let markAsDone = (id) => {
   setTodos((prevTodos) =>{
   return  prevTodos.map((todo) =>{
        if(todo.id==id){
            return {
                ...todo,isDone:true,
            }
        }
         else{
                return todo
            }
    })
   })
    
 
   

}


    return(
        <div>
            <input type="text" placeholder="add a task" value={newTodo} onChange={updateTodoValue} />
            <br /> <br />
            <button onClick={addNewTask}>Add task</button>
            <br /><br /><br /><br />
            <hr />
            <h4>Tasks to do</h4>
            <ul>
                {
                    todos.map((todo) => ( <li key={todo.id}><span style={todo.isDone ? {textDecorationLine:"line-through"}:{}}>{todo.task}</span>
                 &nbsp;   &nbsp;  &nbsp;  <button onClick={() => deleteTodo(todo.id) }>Delete</button>
                 <button onClick={() => markAsDone(todo.id) }>Mark as done</button></li>))

                }
                </ul>
                
                <br /><br />
                <button onClick={markAllDone}>Mark All Done</button></div>
    )
  }