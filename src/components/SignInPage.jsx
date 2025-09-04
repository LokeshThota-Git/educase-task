import React from 'react'
import { useNavigate } from 'react-router-dom';

function SignInPage() {
    const navigate = useNavigate();
    const handleLogin = (e) => {
        e.preventDefault();
        navigate('/profile');
    };
  return (
    <div className=" shadow bg-gray-50 border border-gray-200  w-70 h-150 items-center justify-start flex-col flex ">
      <div className="mt-5 mx-1 px-3 ">
        <h1 className="font-Inter font-bold text-2xl pr-10">
          Signin to your PopX account
        </h1>
        <p className="font-Inter font-medium text-gray-400 text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
        <form
          onSubmit={handleLogin}
          className="flex flex-col items-center justify-center gap-2 mt-6"
        >
          <div className="relative w-full mb-3">
            <label className="absolute -top-2 left-2 text-purple-600 bg-gray-50 px-1 text-xs font-Inter font-semibold mr-2">
              Email Address
            </label>
            <div className="border border-gray-300 w-63 rounded-sm py-2 flex items-center justify-start px-3 ">
              <input
                required
                placeholder="Enter email address"
                type="email"
                className="outline-0 text-xs font-Inter"
              />
            </div>
          </div>
          <div className="relative w-full mb-1">
            <label className="absolute -top-2 left-2 text-purple-600 bg-gray-50 px-1 text-xs font-Inter font-semibold mr-2">
              Password
            </label>
            <div className="border border-gray-300 w-63 rounded-sm py-2 flex items-center justify-start px-3 ">
              <input
                required
                placeholder="Enter password"
                type="password"
                className="outline-0 text-xs font-Inter"
              />
            </div>
          </div>
          <button
            type="submit"
            className="border-none text-white  font-Inter cursor-pointer w-63 text-xs rounded-sm py-[10px] bg-gray-300 hover:bg-violet-500 font-bold transition delay-100 duration-200 ease-out"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignInPage