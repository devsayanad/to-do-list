import { useContext, useRef } from "react";
import { MdOutlineAddBox } from "react-icons/md";
import { TodoItemsContext } from "../Store/todo-items-store";

function AddTodo() {
  const {addNewItem} = useContext(TodoItemsContext)
  
  const todoNameElement = useRef(null);
  const dueDateElement = useRef(null);
  const dueTimeElement = useRef(null);

  const handleAddButtonClicked = (e) => {
    e.preventDefault();

    const todoName = todoNameElement.current.value;
    const dueDate = dueDateElement.current.value;
    const dueTime = dueTimeElement.current.value;

    if (todoName === "" || (dueDate === "" && dueTime === "")) {
      alert("Please fill all fields properly!");
      return;
    }

    addNewItem(todoName, dueDate, dueTime);

    // Clear inputs after adding
    todoNameElement.current.value = "";
    dueDateElement.current.value = "";
    dueTimeElement.current.value = "";
  };

  return (
    <div className="container">
      <form className="row s-row" onSubmit={handleAddButtonClicked}>
        <div className="col-6">
          <input
            type="text"
            ref={todoNameElement}
            placeholder="Enter Todo Here"
            className="form-control"
          />
        </div>
        <div className="s-date">
          <input type="date" ref={dueDateElement} className="form-control" />
        </div>
        <div className="s-time">
          <input type="time" ref={dueTimeElement} className="form-control" />
        </div>
        <div className="col-2">
          <button className="btn btn-success s-button" type="submit">
            <MdOutlineAddBox size={24} />
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTodo;
