 import { useContext } from "react";
import { TodoItemsContext } from "../store/todo-items-store";
import TodoItem from "./TodoItem";
import styles from "./Todoitems.module.css";

const Todoitems = ({todoItems, onDeleteClick}) => {
  const TodoItems =  useContext(TodoItemsContext);
  console.log(`Items from Context ${TodoItemsContext}`);
  
  return  <div className= {styles.itemscontainer}>
    {todoItems.map((item, index) => 
       <TodoItem key= {item.id || index}
       todoDate={item.duedate} 
       todoName={item.name} onDeleteClick={onDeleteClick}></TodoItem>
    )}
  </div>;
}
 
export default Todoitems;