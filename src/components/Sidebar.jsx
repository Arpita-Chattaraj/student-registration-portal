import React from "react";
import { Box, List, ListItemButton, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <Box sx={{ width: 200, bgcolor: "#f0f0f0", height: "150vh" }}>
      <List>
        <ListItemButton component={Link} to="/admin/add">
          <ListItemText primary="Add Student" />
        </ListItemButton>
        <ListItemButton component={Link} to="/admin/list">
          <ListItemText primary="Student List" />
        </ListItemButton>
        <ListItemButton component={Link} to="/admin/view">
          <ListItemText primary="Student view" />
        </ListItemButton>
      </List>
    </Box>
  );
};

export default Sidebar;
