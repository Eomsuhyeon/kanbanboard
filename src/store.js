import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid'; 


export const useKanbanStore = create((set) => ({

  tasks: [],



  addTask: (title, state) => {
   
    set((store) => ({
      
      tasks: [
        ...store.tasks, 
        { id: uuidv4(), title: title, state: state },
      ],
    }));
  },

  
  deleteTask: (id) => {
    set((store) => ({
      tasks: store.tasks.filter((task) => task.id !== id),
    }));
  },
}));