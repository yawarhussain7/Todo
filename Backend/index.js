import express from "express";
import cors from "cors";
import { collectionName, connection } from "./db_config.js";
import { ObjectId } from "mongodb";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const app = express();
// middlewares
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(cookieParser());

// register user
app.post("/sign_up", async (req, res) => {
  const userdata = req.body;

  if (userdata.name && userdata.email && userdata.password) {

    const db = await connection();
    const collection = db.collection("Users");
    const insert = await collection.insertOne(userdata);

    if (insert) {
      jwt.sign({email:userdata.email}, "Google", { expiresIn: "5d" }, (error, token) => {
        if(error || !token){
          return res.send({
            message:"Error in token generation",
            success:false,
          })
        }

       res.cookie("token",token,{
        httpOnly:true,
        sameSite:"lax",
       }).send({
        message: "Sign Up successfully",
        success: true,
        token
       })
      });
    } else {
      res.send({
        message: "Sign Up Failed",
        success: false,
      });
    }

  } else {
    res.send({
      message: "Sign Up Field...",
      success: false,
    });
  }
});
// lgoin user
app.post("/sign_in", async (req, res) => {
  const userdata = req.body;
  if(userdata.email && userdata.password){
    const db =await  connection()
    const collection = await db.collection("Users")
    const get_data = await collection.findOne({email:userdata.email,password:userdata.password}) 
    if(get_data){
        jwt.sign({email:userdata.email},"Google",{expiresIn: "5d"},(error,token)=>{
         res.cookie("token",token,{
          httpOnly:true,
          sameSite:"lax",
         }).send({
          message:"Login successfully",
          success:true,
          token
         })
        })
    }else{
        res.send({
            message:"Login Failed...",
            success:false,
        })
    }
  }else{
    res.send({
        message:"All fields are required...",
        success:false
    })
  }
});

// add new task
app.post("/add-task",verifyJWT, async (req, res) => {
  const db = await connection();
  const collection = await db.collection(collectionName);
  const result = await collection.insertOne(req.body);

  if (result) {
    res.send({
      message: "Task added successfully",
      success: true,
      data: result,
    });
  } else {
    res.send({
      message: "Task failed to added",
      success: false,
    });
  }
 
});
// get all the task which are in DB
app.get("/get-tasks",verifyJWT, async (req, res) => {
  console.log("Test token",req.cookies['token'])
  const db = await connection();
  const collection = await db.collection(collectionName);
  const result = await collection.find().toArray();
  if (result) {
    res.send({
      message: "Get list from DB successfully...",
      success: true,
      result,
    });
  } else {
    res.end({
      message: "Error Failed to get list from DB",
      success: false,
    });
  }
});


// delete task
app.delete("/delete-task/:id", verifyJWT,async (req, res) => {
  const db = await connection();
  const collection = await db.collection(collectionName);
  const id = req.params.id;
  const result = await collection.deleteOne({ _id: new ObjectId(id) });

  if (result) {
    res.send({
      message: "Task deleted successfully",
      success: true,
      result,
    });
  } else {
    res.send({
      message: "Task cannot delete successfully",
      success: false,
    });
  }
});
// update data get single task details
app.get("/update-task-details/:id",verifyJWT, async (req, res) => {
  const db = await connection();
  const collection = await db.collection(collectionName);
  const id = req.params.id;
  const result = await collection.findOne({ _id: new ObjectId(id) });

  if (result) {
    res.send({
      message: "Task Found successfully",
      success: true,
      result,
    });
  } else {
    res.send({
      message: "Task Not found...",
      success: false,
    });
  }
});

app.put("/update-task",verifyJWT, async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const { _id, ...fields } = req.body;
  const update = { $set: fields };

  const updated_task = await collection.updateOne(
    { _id: new ObjectId(_id) },
    update,
  );

  if (updated_task) {
    res.send({
      message: "Task update successfully",
      success: true,
      updated_task,
    });
  } else {
    res.send({
      message: "Task cannot be updated...",
      success: false,
    });
  }
});

app.listen(3000, () => {
  console.log(`App is listen on http://localhost:${3000}`);
});


// verify JWT token verification function
function verifyJWT(req,res,next){

console.log("verify token",req.cookies['token'])
const token = req.cookies['token']

if(!token){
  return res.send({
    message:"Unauthorized access",
    success:false,
  })
}

  jwt.verify(token,"Google",(error,decoded)=>{

    if(error || !decoded){
      return res.send({
        message:"Unauthorized access",
        success:false,
      })
    }

    console.log("Decoded",decoded)
    next()
  })

  
}