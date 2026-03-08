import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Sign_up = () => {
  const [user_data, set_userdata] = useState({
    name: "",
    email: "",
    password: "",
  });
 const navigate = useNavigate();
 useEffect(()=>{
  if(localStorage.getItem("login")){
    navigate('/')
  }
 },[])

  const handle_sign_up = async (event) => {
    event.preventDefault();
    
    let  sign_up_api = await fetch("http://localhost:3000/sign_up", {
      method: "POST",
      body: JSON.stringify(user_data),
      headers: {
        "Content-Type": "application/json",
      },
    });
    
    sign_up_api = await sign_up_api.json();
    if (sign_up_api && sign_up_api.success) {
      toast.success(sign_up_api.message || "Sign Up successfully!");
      document.cookie = "token=" + sign_up_api.token;
      localStorage.setItem("login",user_data.email)
      window.dispatchEvent(new Event("storage"))
      navigate('/sign_in');
      
    } else {
      toast.error(sign_up_api.message || "Sign Up Failed!");
    
    } 
      set_userdata({
      name: "",
      email: "",
      password: "",
    })
   
  };

  return (
    <>
      <ToastContainer />

      <div className="w-[80%] my-5 mx-auto ring ring-purple-700 p-4 rounded">
        <h1 className="text-2xl font-bold text-center my-5">Sign Up</h1>
        <form className="w-[50%] mx-auto" method="post" onSubmit={handle_sign_up}>
          <label
            htmlFor="name"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Name
          </label>
          <input
            onChange={(e) => {
              set_userdata({ ...user_data, name: e.target.value });
            }}
            type="text" value={user_data.name}
            name="name"
            id="name"
            placeholder="Enter your name"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
          <label
            htmlFor="email"
            className="block text-gray-700 text-sm font-bold mb-2 mt-4" 
          >
            Email
          </label>
          <input
            onChange={(e) => {
              set_userdata({ ...user_data, email: e.target.value });
            }}
            type="email" value={user_data.email}
            name="email"
            id="email"
            placeholder="Enter your email"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
          <label
            htmlFor="password"
            className="block text-gray-700 text-sm font-bold mb-2 mt-4"
          >
            Password
          </label>
          <input
            onChange={(e) => {
              set_userdata({ ...user_data, password: e.target.value });
            }}
            type="password"
            value={user_data.password}
            name="password"
            id="password"
            placeholder="Enter your password"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
          <button
            
            type="submit"
            className="bg-purple-700 text-white py-2 w-full px-4 rounded mt-4 hover:bg-purple-800 focus:outline-none focus:shadow-outline"
          >
            Sign Up
          </button>
          <Link
            to="/sign_in"
            className="text-purple-700 hover:text-purple-800 text-sm block text-center mt-4"
          >
            Don't have an account? Sign In
          </Link>
        </form>
      </div>
    </>
  );
};

export default Sign_up;
