import React, { useState } from "react";
import "./App.css";
import UserForm from './UserForm';
import UI from "./UI";

function App() {
const[data,setData]=useState([]);
const DataHandler=(user)=>{
  setData((prev)=>{
    return[...prev,user];
  });
}

  return (
   <>
  <UserForm onExporting={DataHandler}/>
  <UI data={data}/>
   </>

     
  )
}

export default App
