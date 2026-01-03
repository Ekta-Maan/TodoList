import { useState } from "react";
import {v4 as uuid4} from "uuid";
export default function TodoList(){
    let [todos,setTodos] = useState([
        {task:"sample task",id:uuid4(),isDone :false}
    ]);
    let[newTodo,setNewTodo] = useState("");
    let addNewTask = () => {
       setTodos((prevTodos) => {
        return[...prevTodos,{task:newTodo,id:uuid4(),isDone:false}]
       });
       setNewTodo("");

    }
    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
        

    }
    let deleteTodo = (id) => {
        setTodos((prevTodos) => prevTodos.filter(todo) => todo.id != id);
    }
    let markAsDone = (id) => {
     setTodos((prevTodos) => {
        return prevTodos.map((todo)=>{
            if(todo.id == id) {
                return {
                    ...todo,isDone:true,
                }
               
            }
             else {
                    return todo
                }
        })
     })
    }
    let markAllDone = () => {
        setTodos((prevTodos) => {
            prevTodos.map((todo) => (
              {
                  ...todo,isDone:true
              }
            ))
        })
    }
    return(
        <div>
            <input placeholder="Add a task"  value={newTodo} onChange={updateTodoValue}/>
            <br /> <br /><br />
            <button onClick={addNewTask}>Add Task</button>
            <br /><br /><br />
            <hr />
            <h4>Tasks to do</h4>
            <ul>
                {
                    todos.map((todo) => (<li key={todo.id}><span style={todo.isDone ? {textDecoration:"line-through"} : {}}>{todo.task}</span>
                    &nbsp;  &nbsp; <button onClick={() => delete(todo.id)}> Delete</button>
                    <button onClick={() => markAsDone(todo.id)}>Mark as done</button></li>

                    ))
                }
             
            </ul>
            <br /><br />
            <button onClick={() => markAllDone}>Mark all done</button>
        </div>
    )
}