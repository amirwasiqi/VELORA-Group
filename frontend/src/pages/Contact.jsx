import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  MenuItem,
  Alert,
  CircularProgress,
  Paper,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { submitLead } from '../api/website';

const formTypes = [
  { value: 'contact', label: 'General Inquiry' },
  { value: 'quote', label: 'Request a Quote' },
  { value: 'consultation', label: 'Book a Consultation' },
  { value: 'site_assessment', label: 'Request Site Assessment' },
];

export default function Contact({ defaultType = 'contact' }) {
  const [status, setStatus] = useState({ type: null, message: '' });
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      form_type: defaultType,
      full_name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
    },
  });

  const onSubmit = async (data) => {
    setSubmitting(true);
    setStatus({ type: null, message: '' });
    try {
      const res = await submitLead(data);
      setStatus({ type: 'success', message: res.message || 'Submitted successfully.' });
      reset({ form_type: defaultType, full_name: '', email: '', phone: '', company: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Submission failed. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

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
            Contact
          </Typography>
          <Typography variant="h2" sx={{ mt: 1, fontWeight: 700 }}>
            Get in Touch
          </Typography>
          <Typography variant="h6" sx={{ mt: 2, color: 'rgba(255,255,255,0.75)', maxWidth: 520, fontWeight: 400 }}>
            Tell us about your project. Our team will respond promptly.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={5}>
            <Typography variant="h5" gutterBottom>
              Contact Information
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>
              VELORA Group<br />
              100 Brickell Avenue<br />
              Miami, FL 33131<br />
              United States
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
              <strong>Phone:</strong> +1 (305) 555-0100
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              <strong>Email:</strong> info@veloragroup.com
            </Typography>
            <Typography variant="body2" color="text.secondary">
              For vendor or subcontractor registration, use the dedicated forms or select the appropriate type in the form.
            </Typography>
          </Grid>

          <Grid item xs={12} md={7}>
            <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
              {status.type && (
                <Alert severity={status.type} sx={{ mb: 3 }} onClose={() => setStatus({ type: null, message: '' })}>
                  {status.message}
                </Alert>
              )}
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <Grid container spacing={2.5}>
                  <Grid item xs={12}>
                    <TextField
                      select
                      fullWidth
                      label="Inquiry Type"
                      {...register('form_type', { required: true })}
                      defaultValue={defaultType}
                    >
                      {formTypes.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      required
                      error={!!errors.full_name}
                      helperText={errors.full_name && 'Required'}
                      {...register('full_name', { required: true })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      type="email"
                      required
                      error={!!errors.email}
                      helperText={errors.email && 'Valid email required'}
                      {...register('email', {
                        required: true,
                        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Phone" {...register('phone')} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Company" {...register('company')} />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Message"
                      multiline
                      rows={4}
                      {...register('message')}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="secondary"
                      size="large"
                      disabled={submitting}
                      startIcon={submitting ? <CircularProgress size={18} color="inherit" /> : null}
                    >
                      {submitting ? 'Submitting…' : 'Submit'}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
