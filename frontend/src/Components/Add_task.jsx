import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom'
const Add_task = () => {
  const [data, setData] = useState({
    title: "",
    description: ""
  });
  const navigate = useNavigate()

  const handleForm = async (event) => {
    event.preventDefault();
// connect wit backend and add task
    try {
      let result = await fetch("http://localhost:3000/add-task", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json"
        },
        credentials:'include'
      });

      result = await result.json();

      if (result && result.success) {
        toast.success(result.message || "Task added successfully!");
        setData({ title: "", description: "" });

        setTimeout(() => {
          navigate("/")
        }, 4000);
        
      } else {
        toast.error(result?.message || "Failed to add task!");
      }
      
    } catch (error) {
      toast.error("Something went wrong!");
    }
  };

  return (
    <>
      <div className="w-[40%] my-5 mx-auto ring ring-purple-700 p-4 text-center rounded-2xl">
        <h1 className="font-bold">Add Task</h1>

        <form onSubmit={handleForm} className="font-sans flex flex-col gap-4">
          <input
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="border p-2 rounded outline-0 focus:border-purple-700"
            type="text"
            placeholder="Enter your task..."
            required
          />

          <textarea
            value={data.description}
            rows={5}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            className="border p-2 rounded outline-0 focus:border-purple-700"
            placeholder="Enter your task details..."
            required
          ></textarea>

          <button
            type="submit"
            className="bg-purple-700 p-2 text-white rounded transition-all duration-150 hover:rounded-2xl"
          >
            Add Task
          </button>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default Add_task;