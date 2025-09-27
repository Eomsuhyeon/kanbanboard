import React, { useState } from 'react'; 
import './Column.css';
import Task from './Task.jsx';
import { useKanbanStore } from '../store';

function Column({ state }) {
 
  const [text, setText] = useState(''); 
  const [open, setOpen] = useState(false); 

  
const allTasks = useKanbanStore((store) => store.tasks);
const tasks = allTasks.filter((task) => task.state === state);

  
  const addTask = useKanbanStore((store) => store.addTask);
  return (
    <div className="column">
      <div className="titleWrapper">
        <p>{state}</p>
        <button onClick={() => setOpen(true)}>Add</button>
      </div>
      {tasks.map((task) => (
          <Task key={task.id} task={task} />
      ))}

      {open && (
        <div className="Modal">
          <div className="modalContent">
            <input onChange={(e) => setText(e.target.value)} value={text} />
            <button
              onClick={() => {
                addTask(text, state); 
                setText(''); 
                setOpen(false); 
              }}
            >
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Column;