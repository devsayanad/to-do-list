import "bootstrap/dist/css/bootstrap.min.css";
import AppName from "./Component/Appname";
import AddTodo from "./Component/AddTodo";
import "./App.css";
import TodoItems from "./Component/TodoItems";
import WelcomeMessage from "./Component/WelcomeMessage";
import TodoItemsContextProvider from "./Store/todo-items-store";



function App() {

  return (
    <TodoItemsContextProvider>
      <center className="todo-container">
        <AppName />
        <AddTodo />
        <WelcomeMessage />
        <TodoItems />
      </center>
    </TodoItemsContextProvider>
  );
}

export default App;
