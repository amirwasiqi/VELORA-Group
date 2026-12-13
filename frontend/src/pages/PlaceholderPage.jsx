import { Box, Container, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function PlaceholderPage({ title = 'Page' }) {
  return (
    <Box sx={{ py: 12, textAlign: 'center' }}>
      <Container maxWidth="sm">
        <Typography variant="h3" gutterBottom>{title}</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          This section is part of the public website CMS. Content will be managed by administrators
          and loaded from the API. Structure is ready for Phase 2 completion.
        </Typography>
        <Button component={RouterLink} to="/" variant="contained" color="primary">
          Back to Home
        </Button>
      </Container>
    </Box>
  );
}
