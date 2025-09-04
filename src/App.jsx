import React from "react";
import Hero from "./components/Hero";
import SignInPage from "./components/SignInPage";
import { Route, Router, Routes } from "react-router-dom";
import SignUpPage from "./components/SignUpPage";
import Profile from "./components/Profile";
function App() {
  return (
    <div className="items-center justify-center flex h-screen w-fulL">
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}

export default App;
