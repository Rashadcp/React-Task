import React, { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);      
  const [task, setTask] = useState("");        
  

  const handleChange = (e) => {
    setTask(e.target.value);
  };

  
  const addTask = (e) => {
    e.preventDefault();
    if (task.trim() === "") return; 
    setTodos([...todos, task]);     
    setTask("");                    
  };

  
  const deleteTask = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>📝 Todo List</h2>
      <form onSubmit={addTask}>
        <input
          type="text"
          value={task}
          onChange={handleChange}
          placeholder="Enter a task..."
        />
        <button type="submit">Add</button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}{" "}
            <button onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
