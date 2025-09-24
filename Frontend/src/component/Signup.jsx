// src/components/Signup.js
import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, Link } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";

export const Signup = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const submitHandler = async (data) => {
    try {
      const response = await axios.post("http://localhost:3000/user/add", data);

      if (response.status === 201) {
        toast.success("User registered successfully!", {
          position: "top-center",
          onClose: () => navigate("/login"),
        });
      }
    } catch (error) {
      toast.error("Registration failed!", { position: "top-center" });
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

      <Card sx={{ width: 420, boxShadow: 4, borderRadius: 3 }}>
        <CardContent>
          <Box textAlign="center" mb={2}>
            <PersonAddAlt1Icon color="primary" sx={{ fontSize: 40 }} />
            <Typography variant="h5" fontWeight="bold">
              Signup
            </Typography>
          </Box>

          <form onSubmit={handleSubmit(submitHandler)}>
            <TextField
              label="Name"
              fullWidth
              margin="normal"
              {...register("name")}
              required
            />

            <TextField
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              {...register("email")}
              required
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              {...register("password")}
              required
            />

            <TextField
              label="Age"
              type="number"
              fullWidth
              margin="normal"
              {...register("age")}
            />

            <TextField
              label="Gender"
              select
              fullWidth
              margin="normal"
              defaultValue="male"
              {...register("gender")}
            >
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </TextField>

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ py: 1.2, borderRadius: 2, mt: 2 }}
            >
              Signup
            </Button>
          </form>

          {/* Login link */}
          <Box textAlign="center" mt={2}>
            <Typography variant="body2">
              Already have an account?{" "}
              <Link
                to="/login"
                style={{ color: "#1976d2", textDecoration: "none" }}
              >
                Login here
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
