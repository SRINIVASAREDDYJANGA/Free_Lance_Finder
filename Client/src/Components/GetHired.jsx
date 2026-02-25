import React from "react";
import { Container, Typography, Box, Grid, Card, CardContent, Chip, Button } from "@mui/material";

const GetHired = () => {
  return (
    <Container sx={{ marginTop: 10, marginBottom: 10 }}>
      
      {/* Header Section */}
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" fontWeight="bold">
          Get Hired as a Professional Freelancer
        </Typography>
        <Typography variant="h6" color="text.secondary" mt={2}>
          Showcase your expertise and attract top clients worldwide.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        
        {/* Experience */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Professional Experience
              </Typography>
              <Typography>
                • 3+ Years as Full Stack Developer<br/>
                • Worked with international clients<br/>
                • Completed 50+ freelance projects<br/>
                • Expertise in React, Node.js & MongoDB
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Skills */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Core Skills
              </Typography>
              <Box display="flex" flexWrap="wrap" gap={1}>
                <Chip label="React JS" color="primary" />
                <Chip label="Node JS" color="primary" />
                <Chip label="MongoDB" color="primary" />
                <Chip label="Express JS" color="primary" />
                <Chip label="REST APIs" color="primary" />
                <Chip label="UI/UX Design" color="primary" />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Qualification */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Education & Qualification
              </Typography>
              <Typography>
                • B.Tech in Computer Science<br/>
                • Certified MERN Stack Developer<br/>
                • Advanced JavaScript Certification<br/>
                • Cloud Deployment Knowledge (AWS)
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Services */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Services Offered
              </Typography>
              <Typography>
                • Web Application Development<br/>
                • Responsive Website Design<br/>
                • API Integration<br/>
                • Bug Fixing & Optimization<br/>
                • Deployment & Maintenance
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Availability */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Availability
              </Typography>
              <Typography>
                ✔ Available for Full-time & Part-time projects<br/>
                ✔ Flexible working hours<br/>
                ✔ Quick response within 24 hours<br/>
                ✔ Open to long-term collaboration
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Call to Action */}
        <Grid item xs={12} textAlign="center">
          <Box mt={4}>
            <Typography variant="h5" fontWeight="bold" mb={2}>
              Ready to Start Your Next Project?
            </Typography>
            <Button variant="contained" size="large" color="primary">
              Contact Me Now
            </Button>
          </Box>
        </Grid>

      </Grid>
    </Container>
  );
};

export default GetHired;