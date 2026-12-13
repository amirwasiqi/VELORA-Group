import { Box, Container, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function NotFound() {
  return (
    <Box sx={{ py: 14, textAlign: 'center' }}>
      <Container maxWidth="sm">
        <Typography variant="h1" sx={{ fontSize: '5rem', fontWeight: 800, color: 'primary.main', mb: 1 }}>
          404
        </Typography>
        <Typography variant="h4" gutterBottom>
          Page Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          The page you are looking for does not exist or has been moved.
        </Typography>
        <Button component={RouterLink} to="/" variant="contained" color="secondary">
          Return Home
        </Button>
      </Container>
    </Box>
  );
}
