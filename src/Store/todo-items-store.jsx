import { createContext, useReducer } from "react";


export const TodoItemsContext = createContext([]);
const TodoItemsReducer = (currTodoItems, action) => {
   if(action.type ==="NEW_ITEM"){
      return [
        ...currTodoItems,
        {
          name: action.payload.itemName,
          dueDate: action.payload.itemDueDate,
          dueTime: action.payload.itemDueTime,
        },
      ];
    }
    else if(action.type === "DELETE_ITEM"){
      return currTodoItems.filter(
        (item) => item.name !== action.payload.itemName
      );

    
    }
    return currTodoItems;
};

const TodoItemsContextProvider =({children})=>{
    const [todoItems, dispatchTodoItems] = useReducer(TodoItemsReducer, []);

  const addNewItem = (itemName, itemDueDate, itemDueTime) => {
    dispatchTodoItems({
      type: "NEW_ITEM",
      payload: { itemName, itemDueDate, itemDueTime },
    });
  };

  const deleteItem = (todoItemName) => {
    dispatchTodoItems({
      type: "DELETE_ITEM",
      payload: { itemName: todoItemName },
    });
  };
return(<TodoItemsContext.Provider value={{ todoItems, addNewItem, deleteItem }}>{children}
</TodoItemsContext.Provider>)
}
export default TodoItemsContextProvider;