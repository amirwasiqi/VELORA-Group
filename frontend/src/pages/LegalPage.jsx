import { Box, Container, Typography } from '@mui/material';

const content = {
  privacy: {
    title: 'Privacy Policy',
    body: 'This Privacy Policy describes how VELORA Group collects, uses and protects personal information. Full legal text will be finalized by counsel and published through the CMS. Placeholder for Phase 2.',
  },
  terms: {
    title: 'Terms and Conditions',
    body: 'These Terms govern use of the VELORA Group website and services. Full legal text will be finalized by counsel and published through the CMS. Placeholder for Phase 2.',
  },
  cookies: {
    title: 'Cookie Policy',
    body: 'This Cookie Policy explains how cookies and similar technologies are used on the VELORA Group website. Full text will be finalized and published through the CMS. Placeholder for Phase 2.',
  },
};

export default function LegalPage({ type = 'privacy' }) {
  const page = content[type] || content.privacy;
  return (
    <Box>
      <Box sx={{ background: 'linear-gradient(135deg, #1e2535 0%, #2d374d 100%)', color: '#fff', py: 8 }}>
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ fontWeight: 700 }}>{page.title}</Typography>
        </Container>
      </Box>
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
          {page.body}
        </Typography>
      </Container>
    </Box>
  );
}
