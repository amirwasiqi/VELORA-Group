import * as repo from '../repositories/websiteRepository.js';
import { NotFoundError, ValidationError } from '../../../utils/AppError.js';

export async function getHomeData() {
  const [settings, services, featuredProjects] = await Promise.all([
    repo.getSettings(),
    repo.getServices(),
    repo.getFeaturedProjects(6),
  ]);
  return {
    settings,
    services,
    featuredProjects,
  };
}

export async function getPage(slug) {
  const page = await repo.getPublishedPage(slug);
  if (!page) {
    throw new NotFoundError(`Page '${slug}' not found`);
  }
  return page;
}

export async function getServices() {
  return repo.getServices();
}

export async function getService(slug) {
  const service = await repo.getServiceBySlug(slug);
  if (!service) {
    throw new NotFoundError(`Service '${slug}' not found`);
  }
  return service;
}

export async function getProjects(filters) {
  return repo.getProjects(filters);
}

export async function getProject(slug) {
  const project = await repo.getProjectBySlug(slug);
  if (!project) {
    throw new NotFoundError(`Project '${slug}' not found`);
  }
  return project;
}

export async function getTeam(options) {
  return repo.getTeam(options);
}

export async function getArticles(filters) {
  return repo.getArticles(filters);
}

export async function getArticle(slug) {
  const article = await repo.getArticleBySlug(slug);
  if (!article) {
    throw new NotFoundError(`Article '${slug}' not found`);
  }
  return article;
}

export async function submitLead(data, meta = {}) {
  const allowedTypes = ['contact', 'quote', 'consultation', 'site_assessment', 'career', 'vendor', 'subcontractor'];
  if (!allowedTypes.includes(data.form_type)) {
    throw new ValidationError('Invalid form type');
  }
  if (!data.full_name || !data.email) {
    throw new ValidationError('Full name and email are required');
  }
  // Basic email check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new ValidationError('Invalid email address');
  }

  return repo.createLead({
    ...data,
    ip_address: meta.ip,
    user_agent: meta.userAgent,
  });
}

export async function getSettings() {
  return repo.getSettings();
}
