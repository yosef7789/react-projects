import { useState } from "react";

function ToDoList(){
    const[task,setTask] = useState([{ text: "walk the dog", completed: false },
                                    { text: "do laundary", completed: false },
                                    { text: "water plant", completed: false }]);
    const[newTask,setNewTask] = useState();
    

    function getValue(e){
        setNewTask(e.target.value)

    }

    function addTask(){
        setTask((t) => [...t,newTask])
    }
    function deleteTask(index){
        setTask(task.filter((_,i)=> i !== index));
    }
    function moveUP(index){
        if(index > 0){
            const task1 = [...task];
            [task1[index],task1[index - 1]] = [task1[index -1],task1[index]]
            setTask(task1);
        }
    }
    function moveDown(index){
        if(index < task.length -1){
            const task1 = [...task];
            [task1[index],task1[index + 1]] = [task1[index +1],task1[index]]
            setTask(task1);
        }
    }

    function taskDone(index){
        const task1 = [...task];
        task1[index].completed = !task1[index].completed;
        setTask(task1);
    }


    return(
        <>  
        <div>
            <input onChange={getValue} type="text" placeholder="enter a task" />
            <button onClick={addTask}>Add</button>
        </div>
        <div style={{border:"2px solid"}}>
            <ol> {task.map((e,index)=> <li style={{textDecoration: e.completed ? "line-through" : "none"}} key={index} >{e.text} 
                <button onClick={()=>deleteTask(index)}>✖️</button>
                <button onClick={()=>moveUP(index)}>⬆️</button>
                <button onClick={()=>moveDown(index)}>⬇️</button>
                <button onClick={()=>taskDone(index)}>🚫 </button>
            </li>)}
            </ol>
        </div>
        
        </>
    )
}
export default ToDoList


