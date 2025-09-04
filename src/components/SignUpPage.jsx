import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  return (
    <div className="shadow bg-gray-50 border border-gray-200  w-70 h-150 items-center justify-start flex-col flex ">
      <div className="mt-5 mx-1 px-3 ">
        <h1 className="font-Inter font-bold  text-2xl pr-15">
          Create your PopX account
        </h1>
        <form onSubmit={handleRegister} className="flex flex-col flex-1 justify-between content-between h-auto">
          <div className="flex flex-col items-center justify-center gap-2 mt-6">
            <div className="relative w-full mb-3">
              <label className="absolute -top-2 left-2 text-violet-600 bg-gray-50 px-1 text-xs font-Inter font-medium mr-2">
                Full Name<span className="text-red-600">*</span>
              </label>
              <div className="border border-gray-300 w-63 rounded-sm py-1.5 flex items-center justify-start px-3 ">
                <input
                  required
                  placeholder="Enter Full Name"
                  type="text"
                  className="outline-0 text-xs font-Inter"
                />
              </div>
            </div>
            <div className="relative w-full mb-3">
              <label className="absolute -top-2 left-2 text-violet-600 bg-gray-50 px-1 text-xs font-Inter font-medium mr-2">
                Phone number<span className="text-red-600">*</span>
              </label>
              <div className="border border-gray-300 w-63 rounded-sm py-1.5 flex items-center justify-start px-3 ">
                <input
                  required
                  placeholder="Enter mobile number"
                  type="tel"
                  className="outline-0 text-xs font-Inter"
                />
              </div>
            </div>
            <div className="relative w-full mb-3">
              <label className="absolute -top-2 left-2 text-violet-600 bg-gray-50 px-1 text-xs font-Inter font-medium mr-2">
                Email address<span className="text-red-600">*</span>
              </label>
              <div className="border border-gray-300 w-63 rounded-sm py-1.5 flex items-center justify-start px-3 ">
                <input
                  required
                  placeholder="Enter email address"
                  type="email"
                  className="outline-0 text-xs font-Inter"
                />
              </div>
            </div>
            <div className="relative w-full mb-3">
              <label className="absolute -top-2 left-2 text-violet-600 bg-gray-50 px-1 text-xs font-Inter font-medium mr-2">
                Password<span className="text-red-600">*</span>
              </label>
              <div className="border border-gray-300 w-63 rounded-sm py-1.5 flex items-center justify-start px-3 ">
                <input
                  required
                  placeholder="Enter password"
                  type="password"
                  className="outline-0 text-xs font-Inter"
                />
              </div>
            </div>
            <div className="relative w-full mb-3">
              <label className="absolute -top-2 left-2 text-violet-600 bg-gray-50 px-1 text-xs font-Inter font-medium mr-2">
                Company name
              </label>
              <div className="border border-gray-300 w-63 rounded-sm py-1.5 flex items-center justify-start px-3 ">
                <input
                  placeholder="Enter company number"
                  type="text"
                  className="outline-0 text-xs font-Inter"
                />
              </div>
            </div>
            <div className="mb-6 flex flex-col justify-start w-full">
              <label className="block text-xs font-Inter font-medium">
                Are you an Agency?<span className="text-red-600">*</span>
              </label>
              <div className="flex gap-4 mt-1">
                <label
                  htmlFor="Yes"
                  className="flex items-center gap-2 text-xs font-Inter font-medium"
                >
                  <input
                    id="Yes"
                    type="radio"
                    name="agency"
                    className="accent-violet-600 h-4 w-4"
                  />
                  Yes
                </label>
                <label
                  htmlFor="No"
                  className="flex items-center gap-2 text-xs font-Inter font-medium"
                >
                  <input
                    id="No"
                    type="radio"
                    name="agency"
                    className="accent-violet-600 h-4 w-4 "
                  />
                  No
                </label>
              </div>
            </div>
          </div>
          <div className="w-full h-full flex flex-col justify-end items-center">
            <button
              type="submit"
              className="border-none text-white mt-30 font-Inter cursor-pointer w-63 text-xs rounded-sm py-[10px] bg-gray-300 hover:bg-violet-600 font-bold transition delay-100 duration-200 ease-out">
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
