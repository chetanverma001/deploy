import React, { useState } from "react";
import teacherLogin from "../../api/loginApi"; // same api use kar sakte ho
import { useNavigate } from "react-router-dom";

const TeacherLogin = ({ setTeacher }) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [id, setId] = useState("");

  const handleLogin = (e) => {
    e.preventDefault(); 

    const res = teacherLogin(id, email, pass);

    if (res === "Login Successful") {
      const teacher1 = {
        name: "vivek Sir",
        email: "teacher@gmail.com",
        id: "T101",
        subject: "Computer Science"
      };

      setTeacher(teacher1);
      navigate("/teacher/dashboard");
    } else {
      console.log("Login Failed");
    }
  };

  return (
    <div>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter ID"
          onChange={(e) => setId(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPass(e.target.value)}
        />

        <button type="submit">Login Now</button>
      </form>
    </div>
  );
};

export default TeacherLogin;