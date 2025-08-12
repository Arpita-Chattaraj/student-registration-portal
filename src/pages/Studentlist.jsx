import React, { useState, useEffect } from "react";


import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import VisibilityIcon from '@mui/icons-material/Visibility';

import API from "../api/api";
const Studentlist=()=> {
  const[studentList, setStudentList ]=useState([])
  const [openDialog, setOpenDialog] = useState(false);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [deleteid, setDeleteid] = useState(null);
  const [openviewDialog, setopenviewDialog] = useState(false);
  const [viewData, setviewData]=useState({})

useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await API.get("/students");
        console.log(response);
        setStudentList(response?.data);
      } catch (error) {
        console.log(error);
        alert(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);
  const handledelete = async () => {
    if (deleteid) {
      try {
        const response = await API.delete(`/students/${deleteid}`);
        console.log(response);
      } catch (error) {
        console.log("student dlt", error);
      }
    }
  };
   




  const handleOpenDialog = (id) => {
    setDeleteid(id);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setDeleteid(null);
  };
  

  

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: 5 }}>
      <Typography variant="h5" gutterBottom>
        Student List
      </Typography>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ bgcolor: "#f0f0f0" }}>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Action</strong></TableCell>
              {/* <TableCell><strong>Phone Number</strong></TableCell>
              <TableCell><strong>Gender</strong></TableCell>
              <TableCell><strong>Description</strong></TableCell>
              <TableCell><strong>Category</strong></TableCell>
              <TableCell><strong>Hobbies</strong></TableCell>
              <TableCell><strong>Programming Languages</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell> */}
            </TableRow>
          </TableHead>

          <TableBody>
            {Array.isArray(studentList) && studentList.length > 0 ? (
              studentList.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.id}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  {/* <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.gender}</TableCell>
                  <TableCell>{item.description}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>{item.hobby.join(", ")}</TableCell>
                  <TableCell>{item.programmingLanguages.join(", ")}</TableCell> */}
                  <TableCell>
                    <Button onClick={() => navigate(`/admin/edit/${item.id}`)}>
                      {<EditIcon />}
                      </Button>
                      <Button  onClick={() => {
                        setOpenDialog(true);
                        setDeleteid(item.id);
                      }}
                    >
                      {<DeleteIcon />}

                      </Button>
                      <Button onClick={()=>{setopenviewDialog(true);setviewData(item)}}>
                        {<VisibilityIcon/>}
                      </Button>

                      
                    
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={10} align="center">
                  No students found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to delete this student?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button
            onClick={() => {
              handledelete();
              handleCloseDialog();
            }}
            autoFocus
          >
            Delete
          </Button>
        </DialogActions>
            
      </Dialog>
      <Dialog
        open={openviewDialog}
        onClose={()=>setOpenDialog(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">user Details</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <Typography>
              Name: {viewData?.name}
              
            </Typography>
            <Typography>
              Email: {viewData?.email}
              
            </Typography>
          </DialogContentText>
        </DialogContent>           
      </Dialog>




    </Box>
  );
}
export default Studentlist