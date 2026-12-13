import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Typography, Grid, Card, CardContent, Skeleton } from '@mui/material';
import { fetchServices } from '../api/website';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices()
      .then(setServices)
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box>
      <Box sx={{ background: 'linear-gradient(135deg, #1e2535 0%, #2d374d 100%)', color: '#fff', py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: '#c9a227', fontWeight: 600 }}>Services</Typography>
          <Typography variant="h2" sx={{ mt: 1, fontWeight: 700 }}>Construction Services</Typography>
          <Typography variant="h6" sx={{ mt: 2, color: 'rgba(255,255,255,0.75)', maxWidth: 560, fontWeight: 400 }}>
            Comprehensive construction capabilities across residential, commercial, industrial and civil sectors.
          </Typography>
        </Container>
      </Box>
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {loading ? (
          <Grid container spacing={3}>
            {[1,2,3,4,5,6].map(i => (
              <Grid item xs={12} sm={6} md={4} key={i}><Skeleton variant="rounded" height={160} /></Grid>
            ))}
          </Grid>
        ) : (
          <Grid container spacing={3}>
            {services.map((svc) => (
              <Grid item xs={12} sm={6} md={4} key={svc.slug}>
                <Card component={RouterLink} to={`/services/${svc.slug}`} sx={{ height: '100%', textDecoration: 'none', '&:hover': { boxShadow: 6 } }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" gutterBottom>{svc.title}</Typography>
                    <Typography variant="body2" color="text.secondary">{svc.short_description}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}
