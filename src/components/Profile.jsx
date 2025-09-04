import React from 'react'
import { FaCamera } from "react-icons/fa";
function Profile() {
  return (
    <div className=" shadow bg-gray-50 border border-gray-200  w-70 h-150 justify-start flex-col flex ">
      <div className="bg-white w-full h-18 flex items-center justify-start">
        <h1 className="px-3 font-Poppins text-sm font-medium text-gray-600">
          Account Settings
        </h1>
      </div>
      <div className="flex justify-start items-start gap-3 mt-5 pl-4">
        <div className='relative'>
          <img
            className=" rounded-full w-16"
            src="https://www.bottl.fr/assets/img/as-invest-face-3.png"
            alt=""
          />
          <button className='absolute bottom-0 right-0 border border-none bg-violet-600 h-5 w-5 flex justify-center items-center rounded-full' >
            <FaCamera className='text-white text-[10px]'/>
          </button>
        </div>
        <div>
          <p className="font-Poppins text-sm font-semibold">Marry Doe</p>
          <p className="font-Poppins text-xs font-normal text-gray-500">
            Marry@Gmail.Com
          </p>
        </div>
      </div>
      <p className="font-Poppins text-xs font-medium text-gray-500 mt-4 px-3">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore
        perferendis in, blanditiis repudiandae quidem tempora!
      </p>
      <div className="flex h-full flex-col justify-between  w-full">
        <hr className="border-dashed border-gray-400 mt-4" />
        <hr className="border-dashed border-gray-400 mb-8 " />
      </div>
    </div>
  );
}

export default Profile