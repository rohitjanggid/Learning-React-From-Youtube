import { TodoItemsContext } from "../store/todo-item-store";
import { useContext } from "react";

const EmptyTodo = () => {
  const {todoItems} = useContext(TodoItemsContext);
  return <>{todoItems.length == 0 && <h4>No data!</h4>}</>;
};

export default EmptyTodo;
