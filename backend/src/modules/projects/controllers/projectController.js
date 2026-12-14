import * as projectService from '../services/projectService.js';
import { success, created } from '../../../utils/apiResponse.js';

export async function create(req, res, next) {
  try {
    const project = await projectService.createProject(req.body, req.user);
    return created(res, project, 'Project created');
  } catch (err) { next(err); }
}

export async function list(req, res, next) {
  try {
    const { status, page, limit } = req.query;
    const result = await projectService.listProjects(req.user, {
      status,
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 20,
    });
    return success(res, result);
  } catch (err) { next(err); }
}

export async function get(req, res, next) {
  try {
    const project = await projectService.getProject(req.params.id, req.user);
    return success(res, project);
  } catch (err) { next(err); }
}

export async function update(req, res, next) {
  try {
    const project = await projectService.updateProject(req.params.id, req.user, req.body);
    return success(res, project, 'Project updated');
  } catch (err) { next(err); }
}

export async function createSite(req, res, next) {
  try {
    const site = await projectService.createSite(req.params.id, req.user, req.body);
    return created(res, site, 'Site created');
  } catch (err) { next(err); }
}

export async function listSites(req, res, next) {
  try {
    const sites = await projectService.listSites(req.params.id, req.user);
    return success(res, sites);
  } catch (err) { next(err); }
}

export async function createTask(req, res, next) {
  try {
    const task = await projectService.createTask(req.params.id, req.user, req.body);
    return created(res, task, 'Task created');
  } catch (err) { next(err); }
}

export async function listTasks(req, res, next) {
  try {
    const tasks = await projectService.listTasks(req.params.id, req.user, {
      status: req.query.status,
      assigned_to: req.query.assigned_to,
    });
    return success(res, tasks);
  } catch (err) { next(err); }
}

export async function updateTask(req, res, next) {
  try {
    const task = await projectService.updateTask(req.params.id, req.params.taskId, req.user, req.body);
    return success(res, task, 'Task updated');
  } catch (err) { next(err); }
}

export async function createMilestone(req, res, next) {
  try {
    const milestone = await projectService.createMilestone(req.params.id, req.user, req.body);
    return created(res, milestone, 'Milestone created');
  } catch (err) { next(err); }
}

export async function listMilestones(req, res, next) {
  try {
    const milestones = await projectService.listMilestones(req.params.id, req.user);
    return success(res, milestones);
  } catch (err) { next(err); }
}

export async function addMember(req, res, next) {
  try {
    const member = await projectService.addMember(req.params.id, req.user, req.body);
    return created(res, member, 'Member added');
  } catch (err) { next(err); }
}

export async function listMembers(req, res, next) {
  try {
    const members = await projectService.listMembers(req.params.id, req.user);
    return success(res, members);
  } catch (err) { next(err); }
}
