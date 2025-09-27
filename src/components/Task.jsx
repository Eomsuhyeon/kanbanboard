import React from 'react';
import './Task.css'; 
import { useKanbanStore } from '../store';

function Task({ task }) {

  const deleteTask = useKanbanStore((store) => store.deleteTask);
  return (
    <div className="task">
      <p>{task.title}</p>
      <button className="delete-button" onClick={() => deleteTask(task.id)}>
        X
      </button>
    </div>
  );
}

export default Task;