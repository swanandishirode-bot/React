import React,{useState} from "react";
import PropTypes from "prop-types";

function UserProfile({name,age}){
  const [userName,setUserName]=useState("");
  const [userAge,setUserAge]=useState("");

  const handleSubmit=(e)=>{
    
    if(userName===""){
      alert("Plese enter a name");
      return;
    }
    if(!isNaN(userName)){
      alert("Username must be characters");
      return;
    }
    if(isNaN(userAge)){
      console.log("Age field must contain a number")
      alert("Age must be a number.");
      return;
    }
    console.log(userName,userAge);
  };

  return(
    <div>
      <h2>User Profile</h2>
      <form onSubmit={handleSubmit}>
        <input type="text"
              placeholder="Enter name"
              value={userName}
              onChange={(e)=>setUserName(e.target.value)}/>
        <br/>
        <input type="text"
                placeholder="Enter age"
              value={userAge}
              onChange={(e)=>setUserAge(e.target.value)}/>
        <br/>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
UserProfile.propTypes={
    name:PropTypes.string,
    age:PropTypes.number
  };


export default UserProfile;