import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = (event) => {

    event.preventDefault()
    // console.log(event.target, 'event')
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };



  return (
    
    
    <div className="container">
      <h1>My Tasks</h1>
      <p>Stay organised and productive</p>
      <div className="btn-con">
        
      <form onSubmit={addTask}>

      <input
        type="text"
        placeholder="What needs to be done?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button  className="add-btn">Add Task</button>


      </form>
      </div>

      {tasks.map((task) => (
        <div className="task-con" key={task.id}>
          <div className="span-con">
             <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
          />

          <span
            style={{
              textDecoration: task.completed
                ? "line-through"
                : "none",
            }}
          >
            {task.text}
          </span>
          </div>
         

          <button className="delete" onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
    
  );
}

export default App;