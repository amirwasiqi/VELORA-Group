import * as repo from '../repositories/projectRepository.js';
import { NotFoundError, ValidationError, ForbiddenError } from '../../../utils/AppError.js';

export async function createProject(data, user) {
  if (!data.name) throw new ValidationError('Project name is required');
  if (!user.organization_id) throw new ForbiddenError('User has no organization');

  return repo.createProject({
    ...data,
    organization_id: user.organization_id,
    created_by: user.id,
  });
}

export async function listProjects(user, filters) {
  if (!user.organization_id) throw new ForbiddenError('User has no organization');
  return repo.listProjects({ organization_id: user.organization_id, ...filters });
}

export async function getProject(id, user) {
  const project = await repo.getProjectById(id, user.organization_id);
  if (!project) throw new NotFoundError('Project not found');
  return project;
}

export async function updateProject(id, user, data) {
  const project = await repo.updateProject(id, user.organization_id, data);
  if (!project) throw new NotFoundError('Project not found');
  return project;
}

export async function createSite(projectId, user, data) {
  await getProject(projectId, user); // authz check
  if (!data.name) throw new ValidationError('Site name is required');
  return repo.createSite({ ...data, project_id: projectId });
}

export async function listSites(projectId, user) {
  await getProject(projectId, user);
  return repo.listSites(projectId);
}

export async function createTask(projectId, user, data) {
  await getProject(projectId, user);
  if (!data.title) throw new ValidationError('Task title is required');
  return repo.createTask({ ...data, project_id: projectId, created_by: user.id });
}

export async function listTasks(projectId, user, filters) {
  await getProject(projectId, user);
  return repo.listTasks(projectId, filters);
}

export async function updateTask(projectId, taskId, user, data) {
  await getProject(projectId, user);
  const task = await repo.updateTask(taskId, projectId, data);
  if (!task) throw new NotFoundError('Task not found');
  return task;
}

export async function createMilestone(projectId, user, data) {
  await getProject(projectId, user);
  if (!data.name) throw new ValidationError('Milestone name is required');
  return repo.createMilestone({ ...data, project_id: projectId });
}

export async function listMilestones(projectId, user) {
  await getProject(projectId, user);
  return repo.listMilestones(projectId);
}

export async function addMember(projectId, user, { user_id, role_label }) {
  await getProject(projectId, user);
  if (!user_id) throw new ValidationError('user_id is required');
  return repo.addProjectMember(projectId, user_id, role_label);
}

export async function listMembers(projectId, user) {
  await getProject(projectId, user);
  return repo.listProjectMembers(projectId);
}
