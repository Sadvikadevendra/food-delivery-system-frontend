import { useState } from "react";
import { useDispatch } from "react-redux";//useDispatch is a React Redux hook that allows you to send (dispatch) actions to the Redux store.
// Think of it like a remote control that tells Redux →
// “Hey! Update the global state using this action!
import { loginSuccess } from "./authSlice";

import API from "../../api/axios";
import { TextField, Button, Container } from "@mui/material";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      dispatch(loginSuccess(res.data)); // Store token & user
      alert("Login Successful ✅");
    } catch {
      alert("Invalid credentials ❌");
    }
  };

  return (
    <Container maxWidth="xs" className="mt-20 space-y-4">
      <h2 className="text-2xl font-bold text-center">Login</h2>
      <TextField fullWidth label="Email" onChange={(e)=>setEmail(e.target.value)} />
      <TextField fullWidth label="Password" type="password" onChange={(e)=>setPassword(e.target.value)} />
      <Button fullWidth variant="contained" onClick={handleLogin}>Login</Button>
    </Container>
  );
}
