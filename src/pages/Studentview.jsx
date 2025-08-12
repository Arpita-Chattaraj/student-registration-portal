import React from "react";
import { Toolbar, Typography, Box, Avatar } from "@mui/material";

const Studentview = () => {
  // Example: Get signup data from localStorage
  const signupData = JSON.parse(localStorage.getItem("signupData")) || {
    name: "Guest User",
    email: "guest@example.com",
  };

  return (
    <div>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" component="div">
          REGISTRATION PORTAL
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar alt={signupData?.name} />
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography variant="body1">{signupData?.name}</Typography>
            <Typography variant="body2">{signupData?.email}</Typography>
          </Box>
        </Box>
      </Toolbar>
    </div>
  );
};

export default Studentview;
