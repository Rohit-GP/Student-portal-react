import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./Navbar";
import {
  Home,
  About,
  Courses,
  CourseDetails,
  Login,
  Dashboard,
  Admin,
  AddCourse,
  Unauthorized,
  NotFound
} from "./Pages";

function App() {

  const [role, setRole] = useState("");

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/login" element={<Login setRole={setRole} />} />
        <Route path="/dashboard" element={role === "student" ? <Dashboard /> : <Unauthorized />} />
        <Route path="/admin" element={role === "admin" ? <Admin /> : <Unauthorized />} />
        <Route path="/admin/addcourse" element={role === "admin" ? <AddCourse /> : <Unauthorized />}
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;