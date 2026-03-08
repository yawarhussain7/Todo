import { useEffect, useState } from "react"
import { Link,useNavigate } from "react-router-dom"

const Navbar = () => {
  const [login, set_login] = useState(localStorage.getItem("login"))
  const navigate = useNavigate();
  const  logout = ()=>{
    localStorage.removeItem("login")
    set_login(null)
    setTimeout(() => {
      
      navigate('/sign_in');
    }, 0);
  }

  useEffect(()=>{
    const handle_storage=()=>{
      set_login(localStorage.getItem("login"))
    }
    window.addEventListener("storage",handle_storage)
    return ()=>{
      window.removeEventListener("storage",handle_storage)
    }
  },[])

  return (
    <>
    <nav className="border w-[80%] m-auto my-2 py-3 px-5 rounded flex items-center justify-between ">
        <li className="list-none text-3xl font-bold text-purple-700"><Link to="/">Todo</Link></li>
        <ul className="flex gap-3">
            {
              login ? <><li className="font-medium transition-all duration-500 ease-in-out hover:text-purple-700"><Link to="/">List</Link></li>
            <li className="font-medium transition-all duration-500 ease-in-out hover:text-purple-700"><Link to="/add-task">Add Task</Link></li>
            <li className="font-medium transition-all duration-500 ease-in-out hover:text-purple-700"><Link onClick={logout}>Logout</Link></li></>:null
             }
        </ul>
    </nav>
    
    </>
  )
}

export default Navbar