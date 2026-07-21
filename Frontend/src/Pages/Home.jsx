import React, { useContext } from "react";
import { userDataContext } from "../context/userContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Home() {
  const { userData,serverUrl,setUserData } = useContext(userDataContext);
  const navigate = useNavigate()

  const handleLogout = async ()=>{
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`,
        {withCredentials:true})
        setUserData(null)
        navigate("/signin")
    } catch (error) {
        setUserData(null)
        console.log(error)
      
    }
  }

  console.log("userData:", userData);

  return (
    <div className="w-full min-h-screen bg-gradient-to-t from-black to-[#02023d] flex justify-center items-center flex-col gap-[15px]">
      <button className="min-w-[150px] h-[60px] mt-[30px] text-black  absolute top-[20px] right-[20px] cursor-pointer font-semibold bg-white rounded-full text-[19px]" onClick={handleLogout}>Logout</button>
      <button className="min-w-[150px] h-[60px] mt-[30px] text-black font-semibold cursor-pointer  absolute top-[100px] right-[20px] px-[20px] py-[10px] bg-white rounded-full text-[19px]" onClick={()=>navigate("/customize")}>Customize your Assistant</button>
      <div className="w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl shadow-lg">
        <img
          src={userData?.assistantImage}
          alt="assistant"
          className="h-full w-full object-cover"
        />
      </div>
      <h1 className = "text-white text-[18px] font-semibold">I'm {userData?.assistantName}</h1>
    </div>
  );
}

export default Home;
