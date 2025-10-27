import { useState, useRef } from "react";
import { IoBagAddSharp } from "react-icons/io5";

function AddTodo({onNewItem}){

   const [todoName, setTodoName] = useState("");
   const [dueDate, setDueDate] = useState("");
   const noofUpdates = useRef(0);

  const handleNameChange =  (event) =>{
      setTodoName(event.target.value);
      noofUpdates.current += 1;
      
  };
  const handleDateChange = (event) => {
       setDueDate(event.target.value);
       console.log(`noofUpdates are: ${noofUpdates.current}`)

  };

  const handleAddButtonClicked = () => {
     onNewItem(todoName , dueDate);
    setDueDate("");
    setTodoName("");
  };

      return  <div className="container text-center">
        <form className="row kg-row">
          <div className="col-6">
            <input type="text" placeholder="Enter TODO Here"
            value={todoName} 
            onChange={handleNameChange}
            />
            </div>
          <div className="col-4">
            <input type="date" 
              value={dueDate}
              onChange={handleDateChange}
            />
          </div>
          <div className="col-2">
             <button type="button" className="btn btn-success kg-button"
              onClick={handleAddButtonClicked}
             > <IoBagAddSharp />
     </button>
          </div>
        </form>
     </div>
}

export default AddTodo;