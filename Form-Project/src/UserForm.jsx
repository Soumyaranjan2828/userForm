
import React,{useState} from "react";
function UserForm(props){
    const[Textinp,setTextinp]=useState('');
    const[Numinp,setNuminp]=useState(null);
    const[addinp,setAddinp]=useState('');
    const NameHandler=(event)=>{
        setTextinp(event.target.value);
    }
    const NumHandler=(event)=>{
        setNuminp(event.target.value);
    }
    const AddHandler=(event)=>{
        setAddinp(event.target.value);
    }
    const SubmitHandler=(event)=>{
      event.preventDefault();
      const UserData={
        Name:Textinp,
        Mobile:Numinp,
        Address:addinp
      }
      props.onExporting(UserData);
    }
    return(
        <>
        <form onSubmit={SubmitHandler}>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" onChange={NameHandler} value={Textinp} />
            <label htmlFor="num">Mobile</label>
            <input type="number" id="num" onChange={NumHandler} value={Numinp}/>
            <label htmlFor="Add">Address</label>
            <input type="text" id="Add" onChange={AddHandler} value={addinp}/>
            <button type="submit">Add</button>
        </form>
        </>
    )
}
export default UserForm;