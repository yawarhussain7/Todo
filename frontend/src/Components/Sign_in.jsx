import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Sign_in = () => {
  const [user_data, set_userdata] = useState({
    email: "",
    password: "",
  });

  const  navigate = useNavigate();

  useEffect(()=>{
    if(localStorage.getItem("login")){
      navigate('/')
    }
  },[])

  const handle_sign_in = async (e) => {
    e.preventDefault()
    let sign_in_api = await fetch("http://localhost:3000/sign_in", {
      method: "POST",
      body: JSON.stringify(user_data),
      headers: {
        "Content-Type": "Application/json",
      },
    });

    sign_in_api = await sign_in_api.json();

    if (sign_in_api && sign_in_api.success) {
      toast.success(sign_in_api.message || "Sign Up successfully!");
      document.cookie = "token=" + sign_in_api.token;
      localStorage.setItem("login",user_data.email)
      
      navigate('/');
    } else {
      toast.error(sign_in_api.message || "Sign Up Failed!");
    }

    set_userdata({
      email:"",
      password:""
    })
  };

  return (
    <>
      <ToastContainer />
      <div className="w-[80%] my-5 mx-auto ring ring-purple-700 p-4 rounded">
        <h1 className="text-2xl font-bold text-center my-5">Sign In</h1>
        <form
          className="w-[50%] mx-auto"
          method="post"
          onSubmit={handle_sign_in}
        >
          <label
            htmlFor="email"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Email
          </label>
          <input
            onChange={(event) => {
              set_userdata({ ...user_data, email: event.target.value });
            }}
            type="email"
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
            onChange={(event) => {
              set_userdata({ ...user_data, password: event.target.value });
            }}
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
          <button
            type="submit"
            className="bg-purple-700 text-white py-2 w-full px-4 rounded mt-4 hover:bg-purple-800 focus:outline-none focus:shadow-outline"
          >
            Sign In
          </button>
          <Link
            to="/sign_up"
            className="text-purple-700 hover:text-purple-800 text-sm block text-center mt-4"
          >
            Don't have an account? Sign Up
          </Link>
        </form>
      </div>
    </>
  );
};

export default Sign_in;
