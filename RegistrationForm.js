import React from "react";
import useForm from "./useForm";
function RegistrationForm({ onRegister }) {
  const registerSubmit = (values) => {
    console.log("Registration Form Submitted:", values);
    alert("Registration successful! Now you can login.");
    onRegister();
  };
  const { values, handleChange, handleSubmit } = useForm(
    { name: "", email: "", password: "" },
    registerSubmit
  );
  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={values.name}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={values.email}
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={values.password}
        onChange={handleChange}
      />
      <button type="submit">Register</button>
    </form>
  );
}
export default RegistrationForm;