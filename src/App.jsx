import AppName from "./Components/AppName";
import AddTodo from "./Components/AddTodo";
import Todoitems from "./Components/Todoitems";
import './App.css';
import { useState } from "react";
import WelcomeMessage from "./Components/WelcomeMessage";
import { TodoItemsContext } from "./store/todo-items-store";


function App() {

   const [todoItems , setTodoItems] = useState([]);

   const handleNewItem = (itemName, itemDueDate) => {
        console.log(`New items Added: ${itemName} Date: ${itemDueDate}` );
        const newTodoItems =
         [
          ...todoItems, {name: itemName,
     duedate:  itemDueDate }
    ];
    setTodoItems(newTodoItems);
   };

   const handleDeleteItem = (todoItemName) => {
    const newTodoItems = todoItems.filter (item => item.name !== todoItemName);
    setTodoItems(newTodoItems);
        //console.log(`Item Deleted: ${todoItemName}`);
   }

   const defaultTodoItems = [{name: 'Buy Ghee', duedate: '17/11/2025'}];

  return (
     <TodoItemsContext.Provider value={[defaultTodoItems]}>
    <center className="todo-container">
      <AppName />
      <AddTodo onNewItem= {handleNewItem}></AddTodo>
       <WelcomeMessage todoItems={todoItems}></WelcomeMessage>
      <Todoitems todoItems={todoItems} onDeleteClick={handleDeleteItem}></Todoitems>
      
    </center>
    </TodoItemsContext.Provider>
  );
}

export default App;

