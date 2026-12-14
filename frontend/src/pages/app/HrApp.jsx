import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Typography, Grid, Card, CardContent, Button, Alert, Skeleton, Chip } from '@mui/material';
import api from '../../api/client';

export default function HrApp() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) { navigate('/login'); return; }
    api.defaults.headers.common.Authorization = `Bearer ${token}`;

    Promise.all([
      api.get('/hr/employees'),
      api.get('/hr/departments'),
    ])
      .then(([empRes, depRes]) => {
        setEmployees(empRes.data.data?.data || []);
        setDepartments(depRes.data.data || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [navigate]);

  return (
    <Box sx={{ py: 4, minHeight: '80vh' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="h4" fontWeight={700}>HR & Workforce</Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button variant="outlined" onClick={() => navigate('/app/projects')}>Projects</Button>
            <Button variant="outlined" onClick={() => navigate('/app/finance')}>Finance</Button>
            <Button variant="contained" color="secondary" onClick={() => navigate('/')}>Public Site</Button>
          </Box>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Typography variant="h6" sx={{ mb: 2 }}>Departments</Typography>
        {loading ? <Skeleton height={60} /> : (
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 4 }}>
            {departments.map((d) => (
              <Chip key={d.id} label={`${d.name} (${d.code || '—'})`} />
            ))}
          </Box>
        )}

        <Typography variant="h6" sx={{ mb: 2 }}>Employees</Typography>
        <Grid container spacing={2}>
          {loading ? (
            [1, 2, 3].map((i) => <Grid item xs={12} md={4} key={i}><Skeleton variant="rounded" height={100} /></Grid>)
          ) : employees.map((e) => (
            <Grid item xs={12} md={4} key={e.id}>
              <Card>
                <CardContent>
                  <Typography fontWeight={600}>{e.first_name} {e.last_name}</Typography>
                  <Typography variant="body2" color="text.secondary">{e.position_title}</Typography>
                  <Typography variant="caption" display="block">{e.email}</Typography>
                  <Chip size="small" label={e.status} sx={{ mt: 1 }} color={e.status === 'active' ? 'success' : 'default'} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
