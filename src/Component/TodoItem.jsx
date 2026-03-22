import { useContext } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { TodoItemsContext } from "../Store/todo-items-store";

function TodoItem({ todoName, todoDate, todoTime }) {
  const {deleteItem} = useContext(TodoItemsContext)
  
  return (
    <div className="container">
      <div className="row s-row align-items-center">
        <div className="col-4">{todoName}</div>
        <div className="col-3">{todoDate}</div>
        <div className="col-3">{todoTime}</div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger s-button"
            onClick={() => deleteItem(todoName)}
          >
            <AiOutlineDelete />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
