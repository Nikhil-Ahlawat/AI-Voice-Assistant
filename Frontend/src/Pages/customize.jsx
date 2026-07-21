import React, { useContext, useRef, useState } from "react";

import image1 from "/images/image1.png";
import image2 from "/images/image2.jpg";
import image3 from "/images/authBg.png";
import image4 from "/images/image4.png";
import image5 from "/images/image5.png";
import image6 from "/images/image6.jpeg";
import image7 from "/images/image7.jpeg";
import Card from "../components/Cards.jsx";
import { RiImageAddLine } from "react-icons/ri";
import { userDataContext } from "../context/userContext.jsx";
import { useNavigate } from "react-router-dom";
import { MdKeyboardBackspace } from "react-icons/md";

function Customize() {
  const navigate = useNavigate();
  const {
    serverUrl,
    userData,
    setUserData,
    backendImage,
    setBackendImage,
    frontendImage,
    setFrontendImage,
    selectedImage,
    setSelectedImage,
  } = useContext(userDataContext);

  const inputImage = useRef();

  const handleImage = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const imageUrl = URL.createObjectURL(file);

  setBackendImage(file);
  setFrontendImage(imageUrl);
  setSelectedImage(imageUrl);
};

  return (
    <div className="w-full min-h-screen bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col p-[20px]">
      <MdKeyboardBackspace
        className="absolute top-[30px] cursor-pointer left-[30px] text-white w-[35px] h-[25px]"
        onClick={() => navigate("/")}
      />
      <h1 className="text-white mb-[40px] text-[30px] text-center">
        Select your <span className="text-blue-200">Assistant Image</span>
      </h1>
      <div className="w-full max-w-[60%] flex flex-wrap justify-center items-center gap-[15px]">
        <Card image={image1} />
        <Card image={image2} />
        <Card image={image3} />
        <Card image={image4} />
        <Card image={image5} />
        <Card image={image6} />
        <Card image={image7} />

        <div
          className={`w-[70px] h-[140px] lg:w-[150px] lg:h-[250px] bg-[#030326] border-2 border-[#020220] rounded-2xl overflow-hidden 
    hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white flex items-center justify-center ${selectedImage == "input" ? "border-4 border-white shadow-2xl shadow-blue-950" : null}`}
          onClick={() => {
            inputImage.current.click();
            setSelectedImage("input");
          }}
        >
          {!frontendImage && (
            <RiImageAddLine className="text-white w-[25px] h-[25px]" />
          )}
          {frontendImage && (
            <img src={frontendImage} className="h-full  object-cover"></img>
          )}
        </div>
        <input
          type="file"
          accept="image/*"
          hidden
          ref={inputImage}
          onChange={handleImage}
        />
      </div>
      {selectedImage && (
        <button
          className="min-w-[150px] h-[80px] mt-[30px] text-black font-semibold bg-white rounded-full text-[19px]"
          onClick={() => navigate("/customize2")}
        >
          Next
        </button>
      )}
    </div>
  );
}

export default Customize;
