import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Update = () => {
  const [data, setData] = useState({
    title: "",
    description: "",
  });
  const { id } = useParams();
  const navigate = useNavigate()

  useEffect(() => {
    getTask();
  }, [id]);
// get single task details
  const getTask = async () => {
    let res = await fetch("http://localhost:3000/update-task-details/" + id);
    let task = await res.json();

    if (task.success) {
      setData({
        title: task.result.title,
        description: task.result.description,
      });
     
    }
  };

  // update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    let res = await fetch("http://localhost:3000/update-task/", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        _id:id,
        title:data.title,
        description: data.description
      }),
    });

    let result = await res.json();

    if (result.success) {
      toast.success("Task updated successfully!");
        setTimeout(() => {
                navigate("/")
        }, 3000);
    }else{
        toast.error("Failed to update task ")
    }
  };

  return (
    <>
      <div className="w-[40%] my-5 mx-auto ring ring-purple-700 p-4 text-center rounded-2xl">
        <h1 className="font-bold">Update Task</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
            onChange={(e) =>
              setData({ ...data, description: e.target.value })
            }
            className="border p-2 rounded outline-0 focus:border-purple-700"
            placeholder="Enter your task details..."
            required
          ></textarea>

          <button
            type="submit"
            className="bg-purple-700 p-2 text-white rounded hover:rounded-2xl"
          >
            Update Task
          </button>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default Update;