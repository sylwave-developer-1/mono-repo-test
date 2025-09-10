import React from "react";
import { Route, Routes } from "react-router-dom";
import { Navbar, LoginForm, SignupForm } from "@imagination/common";
import Home from "./pages/Home.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CreateVideo from "./pages/CreateVideo.jsx";
import MyVideos from "./pages/MyVideos.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  return (
    <div className="">
      <Navbar configFileName="textStoryConfig.json" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginForm configFileName="textStoryConfig.json" />} />
        <Route path="/signup" element={<SignupForm configFileName="textStoryConfig.json" />} />
        <Route path="/forgot-password" element={<div className="min-h-screen flex items-center justify-center"><div className="text-center"><h1 className="text-2xl font-bold mb-4">Forgot Password</h1><p>Password reset form will be here</p></div></div>} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create" element={<CreateVideo />} />
        <Route path="/videos" element={<MyVideos />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
