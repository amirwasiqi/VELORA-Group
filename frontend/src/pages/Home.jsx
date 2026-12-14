import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Skeleton,
  Chip,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  Home as HomeIcon,
  Building2,
  Factory,
  HardHat,
  Landmark,
  Paintbrush,
  Crown,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { fetchHome } from '../api/website';

const iconMap = {
  Home: HomeIcon,
  Building2,
  Factory,
  HardHat,
  Landmark,
  Paintbrush,
  Crown,
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchHome()
      .then((res) => {
        if (mounted) {
          setData(res);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => { mounted = false; };
  }, []);

  const services = data?.services || [];
  const projects = data?.featuredProjects || [];
  const settings = data?.settings || {};

  return (
    <Box>
      {/* Hero */}
      <Box
        sx={{
          position: 'relative',
          background: 'linear-gradient(135deg, #1e2535 0%, #2d374d 50%, #3a4a6a 100%)',
          color: '#fff',
          pt: { xs: 10, md: 14 },
          pb: { xs: 12, md: 16 },
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(201,162,39,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.04) 0%, transparent 40%)',
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <Chip
              label="Headquartered in Florida · Serving the United States"
              sx={{
                mb: 3,
                backgroundColor: 'rgba(201,162,39,0.15)',
                color: '#e0bc4a',
                fontWeight: 500,
                border: '1px solid rgba(201,162,39,0.3)',
              }}
            />
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.25rem', sm: '3rem', md: '3.75rem' },
                fontWeight: 800,
                lineHeight: 1.15,
                maxWidth: 800,
                mb: 2,
              }}
            >
              {settings?.homepage?.hero_title || 'Building the Future with Precision & Integrity'}
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 400,
                color: 'rgba(255,255,255,0.75)',
                maxWidth: 560,
                mb: 4,
                lineHeight: 1.6,
              }}
            >
              {settings?.homepage?.hero_subtitle ||
                'National construction excellence delivering residential, commercial, industrial and infrastructure projects.'}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button
                component={RouterLink}
                to="/request-quote"
                variant="contained"
                color="secondary"
                size="large"
                endIcon={<ArrowRight size={18} />}
              >
                Request a Quote
              </Button>
              <Button
                component={RouterLink}
                to="/projects"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'rgba(255,255,255,0.35)',
                  color: '#fff',
                  '&:hover': { borderColor: '#fff', backgroundColor: 'rgba(255,255,255,0.08)' },
                }}
              >
                View Projects
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Services */}
      <Box className="section-padding" sx={{ backgroundColor: '#fff' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="overline" color="secondary.main" fontWeight={600}>
              What We Build
            </Typography>
            <Typography variant="h3" sx={{ mt: 1, mb: 2 }}>
              Construction Services
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto' }}>
              From custom residences to large-scale infrastructure, VELORA Group delivers excellence across every sector.
            </Typography>
          </Box>

          {loading ? (
            <Grid container spacing={3}>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Grid item xs={12} sm={6} md={4} key={i}>
                  <Skeleton variant="rounded" height={180} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Grid container spacing={3}>
              {services.map((svc, i) => {
                const Icon = iconMap[svc.icon] || Building2;
                return (
                  <Grid item xs={12} sm={6} md={4} key={svc.id || svc.slug}>
                    <motion.div custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                      <Card
                        component={RouterLink}
                        to={`/services/${svc.slug}`}
                        sx={{
                          height: '100%',
                          textDecoration: 'none',
                          transition: 'transform 0.2s, box-shadow 0.2s',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 28px rgba(30,37,53,0.12)',
                          },
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Box
                            sx={{
                              width: 48,
                              height: 48,
                              borderRadius: 2,
                              backgroundColor: 'primary.50',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              mb: 2,
                              color: 'primary.main',
                            }}
                          >
                            <Icon size={24} />
                          </Box>
                          <Typography variant="h6" gutterBottom>
                            {svc.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {svc.short_description}
                          </Typography>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                );
              })}
            </Grid>
          )}

          {error && (
            <Typography color="error" textAlign="center" sx={{ mt: 2 }}>
              Unable to load services: {error}. Showing static fallback.
            </Typography>
          )}
        </Container>
      </Box>

      {/* Featured Projects */}
      <Box className="section-padding" sx={{ backgroundColor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 5, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="overline" color="secondary.main" fontWeight={600}>
                Portfolio
              </Typography>
              <Typography variant="h3" sx={{ mt: 1 }}>
                Featured Projects
              </Typography>
            </Box>
            <Button component={RouterLink} to="/projects" endIcon={<ArrowRight size={18} />}>
              View All Projects
            </Button>
          </Box>

          {loading ? (
            <Grid container spacing={3}>
              {[1, 2, 3].map((i) => (
                <Grid item xs={12} md={4} key={i}>
                  <Skeleton variant="rounded" height={280} />
                </Grid>
              ))}
            </Grid>
          ) : projects.length > 0 ? (
            <Grid container spacing={3}>
              {projects.map((project, i) => (
                <Grid item xs={12} sm={6} md={4} key={project.id || project.slug}>
                  <motion.div custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                    <Card
                      component={RouterLink}
                      to={`/projects/${project.slug}`}
                      sx={{
                        height: '100%',
                        textDecoration: 'none',
                        overflow: 'hidden',
                        transition: 'transform 0.2s',
                        '&:hover': { transform: 'translateY(-4px)' },
                      }}
                    >
                      <Box
                        sx={{
                          height: 200,
                          background: 'linear-gradient(135deg, #3a4a6a 0%, #2d374d 100%)',
                          overflow: 'hidden',
                        }}
                      >
                        {project.cover_image ? (
                          <img
                            src={project.cover_image}
                            alt={project.title}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            loading="lazy"
                          />
                        ) : (
                          <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>
                            Project Image
                          </Box>
                        )}
                      </Box>
                      <CardContent>
                        <Chip
                          label={project.category}
                          size="small"
                          sx={{ mb: 1, textTransform: 'capitalize' }}
                        />
                        <Typography variant="h6" gutterBottom>
                          {project.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {project.summary}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {project.location} · {project.status}
                        </Typography>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Typography color="text.secondary" textAlign="center">
              Project portfolio will be published by administrators. Placeholder entries are for demonstration only.
            </Typography>
          )}
        </Container>
      </Box>

      {/* Why VELORA */}
      <Box className="section-padding" sx={{ backgroundColor: '#fff' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="overline" color="secondary.main" fontWeight={600}>
                Why VELORA Group
              </Typography>
              <Typography variant="h3" sx={{ mt: 1, mb: 3 }}>
                Built on Integrity, Delivered with Excellence
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
                VELORA Group is a construction company headquartered in Florida and operating nationally
                across the United States. We combine disciplined project management, skilled craftsmanship
                and transparent communication to deliver projects that stand the test of time.
              </Typography>
              {[
                'Safety-first culture on every site',
                'Transparent budgeting and progress reporting',
                'Experienced project and site leadership',
                'Quality craftsmanship and material standards',
              ].map((item) => (
                <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                  <CheckCircle2 size={20} color="#c9a227" />
                  <Typography variant="body1">{item}</Typography>
                </Box>
              ))}
              <Button
                component={RouterLink}
                to="/about"
                variant="outlined"
                color="primary"
                sx={{ mt: 3 }}
                endIcon={<ArrowRight size={18} />}
              >
                Learn More About Us
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  borderRadius: 3,
                  background: 'linear-gradient(145deg, #2d374d 0%, #1e2535 100%)',
                  p: 5,
                  color: '#fff',
                }}
              >
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                  Ready to start your project?
                </Typography>
                <Typography variant="body1" sx={{ mb: 4, color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>
                  Whether you need a custom residence, commercial facility or civil infrastructure,
                  our team is ready to discuss scope, timeline and budget.
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Button
                    component={RouterLink}
                    to="/request-quote"
                    variant="contained"
                    color="secondary"
                    size="large"
                    fullWidth
                  >
                    Request a Quote
                  </Button>
                  <Button
                    component={RouterLink}
                    to="/contact"
                    variant="outlined"
                    size="large"
                    fullWidth
                    sx={{
                      borderColor: 'rgba(255,255,255,0.3)',
                      color: '#fff',
                      '&:hover': { borderColor: '#fff', backgroundColor: 'rgba(255,255,255,0.06)' },
                    }}
                  >
                    Contact Us
                  </Button>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
