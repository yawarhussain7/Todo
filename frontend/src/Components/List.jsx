import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const List = () => {
  const [tasks, setTasks] = useState([]);


  useEffect(() => {
    getTasks();
  }, []);
  // get all the task form DB
  const getTasks = async () => {
    try {
      let result = await fetch("http://localhost:3000/get-tasks",{
        credentials:'include'
      });
      result = await result.json();

      if (result && result.success) {
        setTasks(result.result);
       
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
     
    }
  };

  const deleteTask= async(id)=>{
    let task = await fetch("http://localhost:3000/delete-task/"+id,{method:'delete',credentials:'include'});
    task = await task.json();

    if(task){
        toast.success(task.message || "Task delete successfully!");
       
        setTimeout(() => {
          getTasks()
        }, 3000);
    }else{
      toast.error(task?.message || "Failed to delete task!");
    }

  }

  return (
   <>
   
    <div className="w-[80%] my-5 mx-auto ring ring-purple-700 p-4 rounded">
      <h1 className="text-2xl font-bold mb-4 text-center">Task List</h1>

      {tasks.length === 0 ? (
        <p className="text-gray-600 text-center">
          No tasks available. Please add some tasks.
        </p>
      ) : (
        tasks.map((task, index) => (
          <div
            key={index}
            className="flex gap-4 justify-between items-center border p-3 rounded mb-2"
          >
            <h2 className="text-xl font-semibold">{task.title}</h2>

            <p className="text-gray-700">{task.description}</p>

            <div>
              <Link to={"/update-task/"+task._id} className="bg-green-500 text-white px-4 py-2 rounded mr-2 cursor-pointer transition-all duration-300 ease-in hover:bg-green-700">
                Edit
              </Link>
              <button className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer transition-all duration-300 ease-in hover:bg-red-700"
              onClick={()=>{deleteTask(task._id)}}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
     <ToastContainer position="top-right" autoClose={3000} />

    </div>
    
   </>

   
  );
};

export default List;
