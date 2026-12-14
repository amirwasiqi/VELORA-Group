import { Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import LegalPage from './pages/LegalPage';
import PlaceholderPage from './pages/PlaceholderPage';
import Login from './pages/auth/Login';
import ProjectsApp from './pages/app/ProjectsApp';
import FinanceApp from './pages/app/FinanceApp';
import HrApp from './pages/app/HrApp';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<PlaceholderPage title="Service Detail" />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<PlaceholderPage title="Project Detail" />} />
        <Route path="team" element={<PlaceholderPage title="Our Team" />} />
        <Route path="careers" element={<PlaceholderPage title="Careers" />} />
        <Route path="news" element={<PlaceholderPage title="News & Insights" />} />
        <Route path="contact" element={<Contact defaultType="contact" />} />
        <Route path="request-quote" element={<Contact defaultType="quote" />} />
        <Route path="consultation" element={<Contact defaultType="consultation" />} />
        <Route path="site-assessment" element={<Contact defaultType="site_assessment" />} />
        <Route path="privacy" element={<LegalPage type="privacy" />} />
        <Route path="terms" element={<LegalPage type="terms" />} />
        <Route path="cookies" element={<LegalPage type="cookies" />} />
        <Route path="login" element={<Login />} />
        <Route path="app/projects" element={<ProjectsApp />} />
        <Route path="app/finance" element={<FinanceApp />} />
        <Route path="app/hr" element={<HrApp />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
