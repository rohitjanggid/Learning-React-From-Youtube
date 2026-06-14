import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItem from "./components/TodoItem";
import TodoItems from "./components/TodoItems";
import EmptyTodo from "./components/EmptyTodo";
import "./App.css";
import TodoItemsContextProvider, { TodoItemsContext } from "./store/todo-item-store";


function App() {
  return (
    <TodoItemsContextProvider>
      <center className="todo-container">
        <AppName></AppName>
        <AddTodo></AddTodo>
        <EmptyTodo></EmptyTodo>
        <TodoItems></TodoItems>
      </center>
    </TodoItemsContextProvider>
  );
}

export default App;
