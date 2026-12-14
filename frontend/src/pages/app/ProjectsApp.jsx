import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Grid, Card, CardContent, Chip, Button, Skeleton, Alert,
} from '@mui/material';
import api from '../../api/client';

export default function ProjectsApp() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      navigate('/login');
      return;
    }
    api.defaults.headers.common.Authorization = `Bearer ${token}`;

    api.get('/projects')
      .then((res) => {
        setProjects(res.data.data?.data || []);
      })
      .catch((err) => {
        setError(err.message);
        if (err.message?.includes('Unauthorized') || err.message?.includes('Token')) {
          navigate('/login');
        }
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <Box sx={{ py: 4, minHeight: '80vh' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h4" fontWeight={700}>Projects</Typography>
            <Typography variant="body2" color="text.secondary">
              Signed in as {user?.email || 'User'}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button variant="outlined" onClick={() => navigate('/')}>Public Site</Button>
            <Button variant="contained" color="secondary" onClick={logout}>Logout</Button>
          </Box>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {loading ? (
          <Grid container spacing={3}>
            {[1, 2].map((i) => (
              <Grid item xs={12} md={6} key={i}><Skeleton variant="rounded" height={160} /></Grid>
            ))}
          </Grid>
        ) : projects.length === 0 ? (
          <Typography color="text.secondary">No projects yet. Create one via the API or seed data.</Typography>
        ) : (
          <Grid container spacing={3}>
            {projects.map((p) => (
              <Grid item xs={12} md={6} key={p.id}>
                <Card>
                  {p.cover_image && (
                    <Box sx={{ height: 140, overflow: 'hidden' }}>
                      <img src={p.cover_image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </Box>
                  )}
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="h6">{p.name}</Typography>
                      <Chip label={p.status} size="small" color={p.status === 'active' ? 'success' : 'default'} />
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {p.code} · {p.city}, {p.state} · {p.project_type}
                    </Typography>
                    <Typography variant="body2">{p.description}</Typography>
                    {p.budget && (
                      <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                        Budget: ${Number(p.budget).toLocaleString()}
                      </Typography>
                    )}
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
