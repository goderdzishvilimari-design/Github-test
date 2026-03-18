import { useState, useEffect } from "react";
function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks);} }, []);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
const addTask = () => {
    if (task === "") return;
    setTasks([...tasks, { text: task, done: false }]);
    setTask(""); };
const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete)); };
const toggleTask = (indexToToggle) => {
   const newTasks = tasks.map((t, index) =>
  index === indexToToggle ? { ...t, done: !t.done } : t );
    setTasks(newTasks);
  };
return (
  <div>
   <h1>To-do List 📝</h1>
<input
  value={task}
   onChange={(e) => setTask(e.target.value)}
   placeholder="დაწერე"/>
<button onClick={addTask}>დამატება</button>
<ul>
  {tasks.map((t, index) => (
  <li key={index}>
        <input
    type="checkbox"
      checked={t.done}
     onChange={() => toggleTask(index)}
            />
     <span style={{ textDecoration: t.done ? "line-through" : "none" }}>
      {t.text}
          </span>
       <button onClick={() => deleteTask(index)}>❌</button>
    </li> ))}
      </ul>
    </div> );}
export default App;