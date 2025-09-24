// src/components/Login.js
import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = { email, password };
      const response = await axios.post("http://localhost:3000/user/login", user);
      console.log(response);

      if (response.status === 200) {
        toast.success("User Login successfully!", { position: "top-center" });
        localStorage.setItem("Id", response.data.data._id);
        navigate("/dashboard");
      }
      else{
        toast.error("Invalid credentials!", { position: "top-center" });
      }
    } catch (error) {
      toast.error("Invalid credentials!", { position: "top-center" });
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
    >
      <ToastContainer position="top-center" />

      <Card sx={{ width: 400, boxShadow: 4, borderRadius: 3 }}>
        <CardContent>
          <Box textAlign="center" mb={2}>
            <LockOutlinedIcon color="primary" sx={{ fontSize: 40 }} />
            <Typography variant="h5" fontWeight="bold">
              Login
            </Typography>
          </Box>

          <form onSubmit={handleSubmit}>
           <TextField
  label="Email"
              type="email"
              fullWidth
              margin="normal"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
 
/>

<TextField
  label="Password"
  type="password"
  variant="outlined"
  fullWidth
  margin="normal"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required

/>


            {/* Forgot Password */}
            <Box textAlign="right" mt={1} mb={2}>
              <Link
                to="/forgetPassword"
                style={{
                  fontSize: "14px",
                  color: "#1976d2",
                  textDecoration: "none",
                }}
              >
                Forgot Password?
              </Link>
            </Box>

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ py: 1.2, borderRadius: 2 }}
            >
              Login
            </Button>
          </form>

          {/* Signup link */}
          <Box textAlign="center" mt={2}>
            <Typography variant="body2">
              Don’t have an account?{" "}
              <Link
                to="/"
                style={{ color: "#1976d2", textDecoration: "none" }}
              >
                Signup here
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
