import { useContext } from "react";
import { TodoItemsContext } from "../Store/todo-items-store";
import TodoItem from "./TodoItem";

function TodoItems({ onDeleteClicked }) {
const {todoItems} = useContext(TodoItemsContext)


  return (
    <div className="items-container">
      {todoItems.map((item) => (
        <TodoItem
          key={item.name + item.dueDate + item.dueTime}
          todoName={item.name}
          todoDate={item.dueDate}
          todoTime={item.dueTime}
          onDeleteClicked={onDeleteClicked}
        />
      ))}
    </div>
  );
}

export default TodoItems;
