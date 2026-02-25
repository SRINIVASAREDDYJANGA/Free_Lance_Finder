/* eslint-disable no-unused-vars */
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { styled } from "@mui/material/styles";
import { UserContext } from "../Routing";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import { teal } from "@mui/material/colors";
import LinearProgress from "@mui/material/LinearProgress";

const Profile = () => {
  const navigate = useNavigate();
  const { dispatch } = useContext(UserContext);

  const [userData, setUserData] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const callProfilePage = async () => {
      try {
        const res = await fetch("/profile", {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          credentials: "include",
        });

        const data = await res.json();
        setUserData(data);
        dispatch({ type: "USER", payload: true });

        if (res.status !== 200) {
          throw new Error("Unauthorized");
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    callProfilePage();
  }, [dispatch]);

  const handleSave = async () => {
    try {
      const res = await fetch("/updateProfile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(userData),
      });

      if (res.ok) {
        alert("Profile Updated Successfully");
        setIsEditing(false);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const GetHired = () => {
    navigate("/FindFreelancer/GetHired");
  };

  const PostJobs = () => {
    navigate("/FindJobs/PostJobs");
  };

  const ColorButton = styled(Button)(({ theme }) => ({
    color: theme.palette.getContrastText(teal["A400"]),
    backgroundColor: teal["A200"],
    "&:hover": {
      backgroundColor: teal["A400"],
    },
  }));

  const styling = {
    container: {
      padding: 3,
      marginTop: 14,
      width: "60%",
      boxShadow: "rgba(0, 0, 0, 0.35) 0px 10px 25px",
      borderRadius: "16px",
    },
  };

  if (loading) return null;

  return (
    <>
      <CssBaseline />
      <Container sx={styling.container} fixed>
        <Box sx={{ flexGrow: 2 }}>
          <Grid container spacing={2}>
            {/* LEFT CARD */}
            <Grid item xs={4}>
              <Card>
                <CardContent>
                  <Stack direction="row" spacing={2}>
                    <Avatar
                      alt="profile"
                      src="https://ik.imagekit.io/bhanu1776/Freelansters/osama.jpg"
                      sx={{ width: 56, height: 56 }}
                    />
                  </Stack>

                  <Typography variant="body1" sx={{ fontSize: 20, my: 1 }}>
                    {userData.name}
                  </Typography>

                  <Typography color="text.secondary">
                    Full Stack Developer
                  </Typography>
                </CardContent>

                <CardActions>
                  <ColorButton
                    size="small"
                    variant="contained"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? "Cancel" : "Edit"}
                  </ColorButton>

                  {isEditing && (
                    <ColorButton
                      size="small"
                      variant="contained"
                      onClick={handleSave}
                    >
                      Save
                    </ColorButton>
                  )}

                  <ColorButton
                    size="small"
                    variant="contained"
                    onClick={GetHired}
                  >
                    Get Hired
                  </ColorButton>

                  <ColorButton
                    size="small"
                    variant="contained"
                    onClick={PostJobs}
                  >
                    Post Job
                  </ColorButton>
                </CardActions>
              </Card>
            </Grid>

            {/* RIGHT CARD */}
            <Grid item xs={8}>
              <Card>
                <CardContent>
                  {/* NAME */}
                  <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", mb: 2 }}>
                    <Typography>Name:</Typography>
                    {isEditing ? (
                      <input
                        value={userData.name || ""}
                        onChange={(e) =>
                          setUserData({ ...userData, name: e.target.value })
                        }
                      />
                    ) : (
                      <Typography>{userData.name}</Typography>
                    )}
                  </Box>

                  {/* EMAIL */}
                  <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", mb: 2 }}>
                    <Typography>Email:</Typography>
                    {isEditing ? (
                      <input
                        value={userData.email || ""}
                        onChange={(e) =>
                          setUserData({ ...userData, email: e.target.value })
                        }
                      />
                    ) : (
                      <Typography>{userData.email}</Typography>
                    )}
                  </Box>

                  {/* PHONE */}
                  <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                    <Typography>Number:</Typography>
                    {isEditing ? (
                      <input
                        value={userData.phone || ""}
                        onChange={(e) =>
                          setUserData({ ...userData, phone: e.target.value })
                        }
                      />
                    ) : (
                      <Typography>{userData.phone}</Typography>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* SKILLS */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography>Interest and Skills</Typography>

                  <Typography mt={2}>
                    Web Design:
                    <LinearProgress variant="determinate" value={85} />
                  </Typography>

                  <Typography mt={2}>
                    Video Editing:
                    <LinearProgress variant="determinate" value={55} />
                  </Typography>

                  <Typography mt={2}>
                    Android Development:
                    <LinearProgress variant="determinate" value={70} />
                  </Typography>

                  <Typography mt={2}>
                    Accountancy:
                    <LinearProgress variant="determinate" value={60} />
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </>
  );
};

export default Profile;