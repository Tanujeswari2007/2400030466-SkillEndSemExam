import React from "react";
import useForm from "./useForm";
function LoginForm() {
  const loginSubmit = (values) => {
    console.log("Login Form Submitted:", values);
  };
  const { values, handleChange, handleSubmit } = useForm(
    { email: "", password: "" },
    loginSubmit
  );
  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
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
      <button type="submit">Login</button>
    </form>
  );
}
export default LoginForm;