import { Helmet } from 'react-helmet-async';
import Alert from '@mui/material/Alert';

import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Avatar,
  Box,
  Button,
  Card,
  Container,
  FormHelperText,
  MenuItem,
  Stack,
  TextField,
  Typography,
  Unstable_Grid2 as Grid
} from '@mui/material';
import axios from 'axios';
import { useState } from 'react';

function CreateCategory() {

  const apiUrl = "http://localhost:3001"

  const [category, setCategory] = useState({
      name: "",
      description: ""
  })

  const [alert, setAlert] = useState({
      success: true,
      message: ""
  })

  const handleCategoryInputChange = (e) => {
      let { name, value } = e.target
      // setCategory({
      //     ...category,
      //     [name]: value
      // })
      setCategory((prev) => {
          return {
              ...prev,
              [name]: value
          }
      })
  }

  const handleCategorySubmit = async () => {
      try {
          const res = await axios.post(`${apiUrl}/categories`, category)
          console.log(res);

          if (res.data.success) {
              setAlert({
                  success: true,
                  message: "Category Added Successfully"
              })
          }
          else {
              setAlert({
                  success: false,
                  message: res.data.message
              })
          }

          setCategory({
              name: "",
              description: ""
          })


      }
      catch (err) {
          console.log(err);

          setAlert({
              success: false,
              message: err.response.data.message
          })
      }
  }

  return (
    <>
      <Helmet>
        <title>
          Settings | Carpatin Free
        </title>
      </Helmet>
      <Box
        sx={{
          flexGrow: 1,
          py: 8
        }}
      >
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <div>
              <Typography variant="h4">
                Add Category
              </Typography>
            </div>
            <div>
              <Grid
                container
                spacing={3}
              >
                
                <Grid
                  xs={12}
                  md={8}
                >
                  <Card sx={{ p: 3 }}>
               {
                alert.message && <Alert sx={{ mb: 3}} variant="outlined" 
                severity={alert.success ? "success" : "error"}>
                  {alert.message}
              </Alert>
               }
                      
                      <Box sx={{ maxWidth: 420 }}>
                        <Stack spacing={3}>
                        <TextField 
                          label="Add Category" name="name" value={category.name}
                          onChange={handleCategoryInputChange}
                          />
                          <TextField 
                          label="Category Description" name="description" value={category.description}
                          onChange={handleCategoryInputChange}
                          />
                         
                        </Stack>
                      
                        <Box sx={{ mt: 3 }}>
                          <Button
                            color="primary"
                            size="large"
                            type="submit"
                            variant="contained"
                            onClick={handleCategorySubmit}
                          >
                            Add Categroy
                          </Button>
                        </Box>
                      </Box>
                  </Card>
                </Grid>
              </Grid>
            </div>
          </Stack>
        </Container>
      </Box>
    </>
  );
};

export default CreateCategory;
