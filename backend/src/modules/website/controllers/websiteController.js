import * as websiteService from '../services/websiteService.js';
import { success, created } from '../../../utils/apiResponse.js';

export async function getHome(req, res, next) {
  try {
    const data = await websiteService.getHomeData();
    return success(res, data);
  } catch (err) {
    next(err);
  }
}

export async function getPage(req, res, next) {
  try {
    const page = await websiteService.getPage(req.params.slug);
    return success(res, page);
  } catch (err) {
    next(err);
  }
}

export async function getServices(req, res, next) {
  try {
    const services = await websiteService.getServices();
    return success(res, services);
  } catch (err) {
    next(err);
  }
}

export async function getService(req, res, next) {
  try {
    const service = await websiteService.getService(req.params.slug);
    return success(res, service);
  } catch (err) {
    next(err);
  }
}

export async function getProjects(req, res, next) {
  try {
    const { category, status, search, page, limit } = req.query;
    const result = await websiteService.getProjects({
      category,
      status,
      search,
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 12,
    });
    return success(res, result);
  } catch (err) {
    next(err);
  }
}

export async function getProject(req, res, next) {
  try {
    const project = await websiteService.getProject(req.params.slug);
    return success(res, project);
  } catch (err) {
    next(err);
  }
}

export async function getTeam(req, res, next) {
  try {
    const leadershipOnly = req.query.leadership === 'true';
    const team = await websiteService.getTeam({ leadershipOnly });
    return success(res, team);
  } catch (err) {
    next(err);
  }
}

export async function getArticles(req, res, next) {
  try {
    const { page, limit } = req.query;
    const result = await websiteService.getArticles({
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 10,
    });
    return success(res, result);
  } catch (err) {
    next(err);
  }
}

export async function getArticle(req, res, next) {
  try {
    const article = await websiteService.getArticle(req.params.slug);
    return success(res, article);
  } catch (err) {
    next(err);
  }
}

export async function submitLead(req, res, next) {
  try {
    const meta = {
      ip: req.ip || req.headers['x-forwarded-for'],
      userAgent: req.headers['user-agent'],
    };
    const lead = await websiteService.submitLead(req.body, meta);
    return created(res, lead, 'Your request has been submitted successfully. We will contact you shortly.');
  } catch (err) {
    next(err);
  }
}

export async function getSettings(req, res, next) {
  try {
    const settings = await websiteService.getSettings();
    return success(res, settings);
  } catch (err) {
    next(err);
  }
}
