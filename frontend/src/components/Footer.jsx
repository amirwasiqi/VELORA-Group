import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Grid, Typography, Link, Divider } from '@mui/material';

const serviceLinks = [
  { label: 'Residential', path: '/services/residential' },
  { label: 'Commercial', path: '/services/commercial' },
  { label: 'Industrial', path: '/services/industrial' },
  { label: 'Infrastructure', path: '/services/infrastructure' },
  { label: 'Government', path: '/services/government' },
  { label: 'Renovation', path: '/services/renovation' },
  { label: 'Luxury', path: '/services/luxury' },
];

const companyLinks = [
  { label: 'About Us', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Team', path: '/team' },
  { label: 'Careers', path: '/careers' },
  { label: 'News', path: '/news' },
  { label: 'Contact', path: '/contact' },
];

const legalLinks = [
  { label: 'Privacy Policy', path: '/privacy' },
  { label: 'Terms & Conditions', path: '/terms' },
  { label: 'Cookie Policy', path: '/cookies' },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'primary.dark',
        color: 'rgba(255,255,255,0.85)',
        mt: 'auto',
        pt: 8,
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 1,
                  background: 'linear-gradient(135deg, #c9a227 0%, #e0bc4a 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#1e2535',
                  fontWeight: 800,
                  fontSize: 16,
                }}
              >
                V
              </Box>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                VELORA Group
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ mb: 2, maxWidth: 280, lineHeight: 1.7 }}>
              Premier construction company headquartered in Florida, delivering residential,
              commercial, industrial and infrastructure projects across the United States.
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
              100 Brickell Avenue<br />
              Miami, FL 33131<br />
              +1 (305) 555-0100<br />
              info@veloragroup.com
            </Typography>
          </Grid>

          <Grid item xs={6} sm={4} md={2}>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Services
            </Typography>
            {serviceLinks.map((l) => (
              <Link
                key={l.path}
                component={RouterLink}
                to={l.path}
                display="block"
                variant="body2"
                sx={{ mb: 1, color: 'rgba(255,255,255,0.7)', '&:hover': { color: '#c9a227' } }}
              >
                {l.label}
              </Link>
            ))}
          </Grid>

          <Grid item xs={6} sm={4} md={2}>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Company
            </Typography>
            {companyLinks.map((l) => (
              <Link
                key={l.path}
                component={RouterLink}
                to={l.path}
                display="block"
                variant="body2"
                sx={{ mb: 1, color: 'rgba(255,255,255,0.7)', '&:hover': { color: '#c9a227' } }}
              >
                {l.label}
              </Link>
            ))}
          </Grid>

          <Grid item xs={12} sm={4} md={4}>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Get Started
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, color: 'rgba(255,255,255,0.7)' }}>
              Ready to discuss your next project? Request a quote or schedule a consultation.
            </Typography>
            <Link
              component={RouterLink}
              to="/request-quote"
              sx={{
                display: 'inline-block',
                px: 3,
                py: 1.2,
                backgroundColor: 'secondary.main',
                color: 'primary.dark',
                borderRadius: 2,
                fontWeight: 600,
                fontSize: 14,
                '&:hover': { backgroundColor: 'secondary.light' },
              }}
            >
              Request a Quote
            </Link>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.12)' }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 2,
          }}
        >
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
            © {new Date().getFullYear()} VELORA Group. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            {legalLinks.map((l) => (
              <Link
                key={l.path}
                component={RouterLink}
                to={l.path}
                variant="caption"
                sx={{ color: 'rgba(255,255,255,0.5)', '&:hover': { color: '#c9a227' } }}
              >
                {l.label}
              </Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
