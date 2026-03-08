import Navbar from "./Components/Navbar"
import List from "./Components/List"
import Add_task from "./Components/Add_task"
import { Route, Routes } from "react-router-dom"
import Update from "./Components/Update"
import Sign_in from "./Components/Sign_in"
import Sign_up from "./Components/Sign_up"
import Protected_Route from "./Components/Protected_Route"
const App = () => {
  return (
    <div>

      <Navbar/>

      <Routes>
        
        <Route path={'/'} element={<Protected_Route><List/></Protected_Route>} />
        <Route path={'/add-task'} element={<Protected_Route><Add_task/></Protected_Route>}/>
        <Route path={'/update-task/:id'} element={<Update/>}/>
        <Route path={'/sign_in'} element={<Sign_in/>}/>
        <Route path={'/sign_up'} element={<Sign_up/>}/>
      </Routes>
    </div>
  )
}

export default App