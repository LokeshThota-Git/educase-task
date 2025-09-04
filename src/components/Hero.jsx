import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className=" shadow bg-gray-50 border border-gray-200  w-70 h-150 items-center justify-end flex-col flex ">
      <div className="mb-5 px-3 ">
        <h1 className="font-Inter font-bold text-2xl">Welcome to PopX</h1>
        <p className="font-Montserrat font-medium text-gray-400 text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
        <div className="flex flex-col items-center justify-center gap-2 mt-5">
          <Link to="/signup">
            <button className="border font-Inter cursor-pointer w-63 text-xs rounded-sm py-2 font-bold bg-violet-700 text-white ">
              Create Account
            </button>
          </Link>
          <Link to="/signin">
            <button className="border-none font-Inter cursor-pointer w-63 text-xs rounded-sm py-2 bg-purple-300 font-bold">
              Already Registered? Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;
