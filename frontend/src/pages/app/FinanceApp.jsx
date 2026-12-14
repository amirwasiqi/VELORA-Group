import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Typography, Grid, Card, CardContent, Button, Alert, Skeleton, Chip } from '@mui/material';
import api from '../../api/client';

export default function FinanceApp() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) { navigate('/login'); return; }
    api.defaults.headers.common.Authorization = `Bearer ${token}`;

    Promise.all([
      api.get('/finance/summary'),
      api.get('/finance/invoices'),
    ])
      .then(([sumRes, invRes]) => {
        setSummary(sumRes.data.data);
        setInvoices(invRes.data.data?.data || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [navigate]);

  return (
    <Box sx={{ py: 4, minHeight: '80vh' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="h4" fontWeight={700}>Finance</Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button variant="outlined" onClick={() => navigate('/app/projects')}>Projects</Button>
            <Button variant="outlined" onClick={() => navigate('/app/hr')}>HR</Button>
            <Button variant="contained" color="secondary" onClick={() => navigate('/')}>Public Site</Button>
          </Box>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {loading ? (
          <Skeleton variant="rounded" height={120} />
        ) : summary && (
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={4}>
              <Card><CardContent>
                <Typography variant="overline" color="text.secondary">Open Invoices</Typography>
                <Typography variant="h4">{summary.open_invoices}</Typography>
              </CardContent></Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card><CardContent>
                <Typography variant="overline" color="text.secondary">Outstanding</Typography>
                <Typography variant="h4">${Number(summary.outstanding || 0).toLocaleString()}</Typography>
              </CardContent></Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card><CardContent>
                <Typography variant="overline" color="text.secondary">Collected</Typography>
                <Typography variant="h4">${Number(summary.collected || 0).toLocaleString()}</Typography>
              </CardContent></Card>
            </Grid>
          </Grid>
        )}

        <Typography variant="h6" sx={{ mb: 2 }}>Recent Invoices</Typography>
        <Grid container spacing={2}>
          {invoices.map((inv) => (
            <Grid item xs={12} md={6} key={inv.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography fontWeight={600}>{inv.invoice_number}</Typography>
                    <Chip size="small" label={inv.status} color={inv.status === 'paid' ? 'success' : 'default'} />
                  </Box>
                  <Typography variant="body2" color="text.secondary">{inv.client_name}</Typography>
                  <Typography variant="body1" sx={{ mt: 1 }}>
                    ${Number(inv.total).toLocaleString()} · Paid ${Number(inv.amount_paid).toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
