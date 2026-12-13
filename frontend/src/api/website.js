import api from './client';

export async function fetchHome() {
  const { data } = await api.get('/website/home');
  return data.data;
}

export async function fetchSettings() {
  const { data } = await api.get('/website/settings');
  return data.data;
}

export async function fetchPage(slug) {
  const { data } = await api.get(`/website/pages/${slug}`);
  return data.data;
}

export async function fetchServices() {
  const { data } = await api.get('/website/services');
  return data.data;
}

export async function fetchService(slug) {
  const { data } = await api.get(`/website/services/${slug}`);
  return data.data;
}

export async function fetchProjects(params = {}) {
  const { data } = await api.get('/website/projects', { params });
  return data.data;
}

export async function fetchProject(slug) {
  const { data } = await api.get(`/website/projects/${slug}`);
  return data.data;
}

export async function fetchTeam(params = {}) {
  const { data } = await api.get('/website/team', { params });
  return data.data;
}

export async function fetchArticles(params = {}) {
  const { data } = await api.get('/website/articles', { params });
  return data.data;
}

export async function fetchArticle(slug) {
  const { data } = await api.get(`/website/articles/${slug}`);
  return data.data;
}

export async function submitLead(payload) {
  const { data } = await api.post('/website/leads', payload);
  return data;
}
