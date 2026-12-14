import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Typography, Grid, Card, CardContent, Chip, Skeleton, TextField, MenuItem } from '@mui/material';
import { fetchProjects } from '../api/website';

export default function Projects() {
  const [result, setResult] = useState({ data: [], pagination: {} });
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchProjects({ category: category || undefined })
      .then(setResult)
      .catch(() => setResult({ data: [], pagination: {} }))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <Box>
      <Box sx={{ background: 'linear-gradient(135deg, #1e2535 0%, #2d374d 100%)', color: '#fff', py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: '#c9a227', fontWeight: 600 }}>Portfolio</Typography>
          <Typography variant="h2" sx={{ mt: 1, fontWeight: 700 }}>Projects</Typography>
          <Typography variant="h6" sx={{ mt: 2, color: 'rgba(255,255,255,0.75)', maxWidth: 560, fontWeight: 400 }}>
            Completed and ongoing construction projects. Real project details are managed through the CMS.
          </Typography>
        </Container>
      </Box>
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ mb: 4, maxWidth: 240 }}>
          <TextField
            select
            fullWidth
            size="small"
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="residential">Residential</MenuItem>
            <MenuItem value="commercial">Commercial</MenuItem>
            <MenuItem value="industrial">Industrial</MenuItem>
            <MenuItem value="infrastructure">Infrastructure</MenuItem>
            <MenuItem value="government">Government</MenuItem>
            <MenuItem value="renovation">Renovation</MenuItem>
            <MenuItem value="luxury">Luxury</MenuItem>
          </TextField>
        </Box>
        {loading ? (
          <Grid container spacing={3}>
            {[1,2,3].map(i => <Grid item xs={12} md={4} key={i}><Skeleton variant="rounded" height={260} /></Grid>)}
          </Grid>
        ) : result.data.length === 0 ? (
          <Typography color="text.secondary">No published projects match the selected filters. Administrators can add projects via the CMS.</Typography>
        ) : (
          <Grid container spacing={3}>
            {result.data.map((p) => (
              <Grid item xs={12} sm={6} md={4} key={p.slug}>
                <Card component={RouterLink} to={`/projects/${p.slug}`} sx={{ height: '100%', textDecoration: 'none', '&:hover': { boxShadow: 6 } }}>
                  <Box sx={{ height: 180, background: 'linear-gradient(135deg, #3a4a6a, #2d374d)', overflow: 'hidden' }}>
                    {p.cover_image ? (
                      <img src={p.cover_image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                    ) : (
                      <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.4)' }}>
                        Project Image
                      </Box>
                    )}
                  </Box>
                  <CardContent>
                    <Chip label={p.category} size="small" sx={{ mb: 1, textTransform: 'capitalize' }} />
                    <Typography variant="h6" gutterBottom>{p.title}</Typography>
                    <Typography variant="body2" color="text.secondary">{p.summary}</Typography>
                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>{p.location} · {p.status}</Typography>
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
