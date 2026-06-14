import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItem from "./components/TodoItem";
import TodoItems from "./components/TodoItems";
import "./App.css";

function App() {
  const todoItems = [
    {
      name: "But Milk",
      dueDate: "30/05/2026",
    },
    {
      name: "Go to College",
      dueDate: "30/05/2026",
    },
    {
      name: "Go to market",
      dueDate: "31/05/2026",
    },
  ];

  return (
    <center className="todo-container">
      <AppName></AppName>
      <AddTodo></AddTodo>

      <TodoItems todoItems={todoItems}></TodoItems>
    </center>
  );
}

export default App;
