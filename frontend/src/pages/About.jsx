import { Box, Container, Typography, Grid, Paper } from '@mui/material';

export default function About() {
  return (
    <Box>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1e2535 0%, #2d374d 100%)',
          color: '#fff',
          py: { xs: 8, md: 10 },
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: '#c9a227', fontWeight: 600 }}>
            About Us
          </Typography>
          <Typography variant="h2" sx={{ mt: 1, fontWeight: 700, maxWidth: 700 }}>
            VELORA Group
          </Typography>
          <Typography variant="h6" sx={{ mt: 2, color: 'rgba(255,255,255,0.75)', maxWidth: 600, fontWeight: 400 }}>
            A construction company headquartered in Florida, operating nationally across the United States.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            <Typography variant="h4" gutterBottom>
              Our Mission
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, mb: 4 }}>
              To deliver exceptional construction services with integrity, safety and innovation—
              building lasting value for clients, communities and our team.
            </Typography>
            <Typography variant="h4" gutterBottom>
              Our Vision
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
              To be the most trusted construction partner in the United States, recognized for quality,
              reliability and a safety-first culture.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ p: 4, backgroundColor: 'background.default', borderRadius: 3 }}>
              <Typography variant="h5" gutterBottom>
                Headquarters
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                100 Brickell Avenue<br />
                Miami, FL 33131<br />
                United States
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Phone: +1 (305) 555-0100<br />
                Email: info@veloragroup.com
              </Typography>
            </Paper>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 3, fontStyle: 'italic' }}>
              Note: Company history, awards, certifications and specific project statistics will be
              published only after official verification. No fabricated credentials are displayed.
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
