import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Button,
  TextField,
  Typography,
  InputLabel
} from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import API from "../../api/api";
import { useParams, useNavigate } from "react-router-dom";

const schema = yup.object().shape({
  name: yup.string().required("Name is required").min(3, "Minimum 3 characters"),
  email: yup.string().email("Enter a valid email").required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[0-9]/, "Password must contain at least one number"),
  confirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("password"), null], "Passwords must match"),
});

const Signup = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editData, setEditData] = useState({});
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
  });

  // Fetch data for edit
  useEffect(() => {
    if (id) {
      const fetchUser = async () => {
        setLoading(true);
        try {
          const { data } = await API.get(`/users/${id}`);
          setEditData(data);
        } catch (error) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      };
      fetchUser();
    }
  }, [id]);

  // Prefill for edit
  useEffect(() => {
    if (editData && Object.keys(editData).length > 0) {
      Object.keys(editData).forEach((key) => {
        if (key in editData) setValue(key, editData[key]);
      });
    }
  }, [editData, setValue]);

  // Submit handler
  const onSubmit = async (data) => {
    try {
      if (!id) {
        // Only check duplicate email if creating a new user
        const existingUser = await API.get(`/users?email=${data.email}`);
        if (existingUser.data.length > 0) {
          alert("Email already registered!");
          return;
        }
      }

      if (id) {
        await API.put(`/users/${id}`, data);
        alert("User updated successfully!");
      } else {
        await API.post("/users", data);
        alert("Signup successful! Please log in.");
      }
      
      reset();
      navigate("/login");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        bgcolor: "#f0f0f0",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper elevation={3} sx={{ padding: 4, width: 300 }}>
        <Typography variant="h5" gutterBottom>
          {id ? "Edit User" : "Signup"}
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Box>
            <InputLabel>Name</InputLabel>
            <TextField
              fullWidth
              margin="normal"
              {...register("name")}
              error={!!errors.name}
              helperText={errors.name?.message}
            />
          </Box>

          <Box>
            <InputLabel>Email</InputLabel>
            <TextField
              type="email"
              fullWidth
              margin="normal"
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Box>

          <Box>
            <InputLabel>Password</InputLabel>
            <TextField
              type="password"
              fullWidth
              margin="normal"
              {...register("password")}
              error={!!errors.password}
              helperText={errors.password?.message}
            />
          </Box>

          <Box>
            <InputLabel>Confirm Password</InputLabel>
            <TextField
              type="password"
              fullWidth
              margin="normal"
              {...register("confirmPassword")}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
            />
          </Box>

         <Button
  fullWidth
  type="submit"
  variant="contained"
  color={id ? "success" : "primary"} // success = green
  sx={{ mt: 2 }}
>
  Submit
</Button>

        </form>
      </Paper>
    </Box>
  );
};

export default Signup;
