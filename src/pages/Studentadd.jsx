import React from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Paper,
  FormControl,
  InputLabel,
  Select,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormHelperText,
  FormGroup,
  Checkbox,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useEffect , useState } from "react"; 
import API from "../api/api";
import {  useParams , useNavigate } from "react-router-dom";
const hobbiesList = ["Reading", "Traveling", "Sports", "Music"];
const programmingLanguagesList = ["JavaScript", "Python", "C++", "Java"];
const categoriesList = ["School", "College", "Professional"];

const schema = yup.object().shape({
  name: yup.string().required("Name is required").min(3, "Minimum 3 characters"),
  email: yup.string().email("Enter a valid email").required("Email is required"),
  phone: yup
    .string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Only numbers are allowed")
    .length(10, "Phone number must be exactly 10 digits"),
  gender: yup.string().required("Please select a gender"),
  description: yup.string().required("Description is required").min(3, "Minimum 10 characters"),
  category: yup.string().required("Please select a category"),
  hobby: yup.array().min(1, "Select at least one hobby"),
  programmingLanguages: yup.array().min(1, "Select at least one programming language"),
  photo: yup
    .mixed()
    .required("Please select a photo")
    .test("fileType", "Only image files are allowed", (value) => {
      return value && value.type && value.type.startsWith("image/");
    }),
});

const Studentadd=()=> {
  const { id } = useParams();
  const [editData, setEditData] = useState({});
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      gender: "",
      description: "",
      category: "",
      hobby: [],
      programmingLanguages: [],
      photo: null,
    },
  });
  useEffect(() => {
    if (id) {
      const fetchIdData = async () => {
        setLoading(true);
        try {
          const response = await API.get(`/students/${id}`);
          setEditData(response.data);
        } catch (error) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      };
      fetchIdData();
    }
  }, [id]);

  useEffect(() => {
    if (editData && Object.keys(editData).length > 0) {
      Object.keys(editData).forEach((key) => {
        console.log(key, editData[key]);
        setValue(key, editData[key]);
      });
    }
  }, [editData, setValue]);

  const watchHobby = watch("hobby") || [];
  const watchProgrammingLanguages = watch("programmingLanguages") || [];

  const onSubmit = async (data) => {
    try {
      if (id) {
        await API.put(`/students/${id}`, data);
        alert("student updated successfully!");
      } else {
        await API.post("/students", data);
        alert("student added successfully!");
        reset(); // clear form
        navigate("/admin/list");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", mt: 4, p: 3, border: "1px solid #ccc", borderRadius: 2 }}>
      <Typography variant="h5" mb={2}>
        {id ? "Edit student details" : "Add New student"}
      </Typography>

      <Paper elevation={3} sx={{ p: 4 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box>
            <InputLabel >Name</InputLabel>
            <TextField
            // label="Name"
            fullWidth
            margin="normal"
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          </Box>
          <Box>
            <InputLabel >Email</InputLabel>
          

          <TextField
            // label="Email"
            type="email"
            fullWidth
            margin="normal"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          </Box>
          <Box>
            <InputLabel >Phone Number</InputLabel>
            <TextField
            // label="Phone Number"
            fullWidth
            margin="normal"
            {...register("phone")}
            error={!!errors.phone}
            helperText={errors.phone?.message}
          /></Box>
          <Box>
            <InputLabel >Gender</InputLabel>
            <FormControl component="fieldset" margin="normal" error={!!errors.gender} fullWidth>
            
            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <RadioGroup row {...field}>
                  <FormControlLabel value="Female" control={<Radio />} label="Female" />
                  <FormControlLabel value="Male" control={<Radio />} label="Male" />
                  <FormControlLabel value="Other" control={<Radio />} label="Other" />
                </RadioGroup>
              )}
            />
            <FormHelperText>{errors.gender?.message}</FormHelperText>
          </FormControl>

          </Box>
          <Box>
            <InputLabel >Description</InputLabel>
            <TextField
            // label="Description"
            multiline
            rows={3}
            fullWidth
            margin="normal"
            {...register("description")}
            error={!!errors.description}
            helperText={errors.description?.message}
          />

          </Box>
          <Box>
            <InputLabel>Category</InputLabel>
            <FormControl fullWidth margin="normal" error={!!errors.category}>
            
            <Select {...register("category")} defaultValue="">
              <MenuItem value="">-- Select Category --</MenuItem>
              {categoriesList.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </Select>
            <FormHelperText>{errors.category?.message}</FormHelperText>
          </FormControl>

          </Box>
          <Box>
            <InputLabel>Hobbies</InputLabel>

            <FormControl component="fieldset" margin="normal" error={!!errors.hobby} fullWidth>
            {/* <FormLabel component="legend">Hobbies</FormLabel> */}
            <FormGroup row>
              {hobbiesList.map((hob) => (
                <FormControlLabel
                  key={hob}
                  control={
                    <Checkbox
                      value={hob}
                      {...register("hobby")}
                      checked={watchHobby.includes(hob)}
                    />
                  }
                  label={hob}
                />
              ))}
            </FormGroup>
            <FormHelperText>{errors.hobby?.message}</FormHelperText>
          </FormControl>


          </Box>
          <Box>
            <InputLabel>Programming Languages</InputLabel>
            <FormControl component="fieldset" margin="normal" error={!!errors.programmingLanguages} fullWidth>
            {/* <FormLabel component="legend">Programming Languages</FormLabel> */}
            <FormGroup row>
              {programmingLanguagesList.map((lang) => (
                <FormControlLabel
                  key={lang}
                  control={
                    <Checkbox
                      value={lang}
                      {...register("programmingLanguages")}
                      checked={watchProgrammingLanguages.includes(lang)}
                    />
                  }
                  label={lang}
                />
              ))}
            </FormGroup>
            <FormHelperText>{errors.programmingLanguages?.message}</FormHelperText>
          </FormControl>

          </Box>
          <Box>
            <InputLabel>photo</InputLabel>
            <Controller
            name="photo"
            control={control}
            render={({ field }) => (
              <input
                type="file"
                accept="image/*"
                onChange={(e) => field.onChange(e.target.files[0])}
                style={{ marginTop: "10px" }}
              />
            )}
          />
          <FormHelperText error>{errors.photo?.message}</FormHelperText>

          </Box>

          

          
          

          

          
          

          

          <Button fullWidth type="submit" variant="contained" sx={{ mt: 2 }}>
            {id ? "UPDATE" : "SAVE"}
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
export default Studentadd
