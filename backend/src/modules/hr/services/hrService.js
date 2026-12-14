import * as repo from '../repositories/hrRepository.js';
import { NotFoundError, ValidationError, ForbiddenError } from '../../../utils/AppError.js';

function requireOrg(user) {
  if (!user.organization_id) throw new ForbiddenError('User has no organization');
  return user.organization_id;
}

export async function listEmployees(user, filters) {
  return repo.listEmployees({ organization_id: requireOrg(user), ...filters });
}

export async function getEmployee(id, user) {
  const emp = await repo.getEmployee(id, requireOrg(user));
  if (!emp) throw new NotFoundError('Employee not found');
  return emp;
}

export async function createEmployee(user, data) {
  if (!data.first_name || !data.last_name) throw new ValidationError('first_name and last_name are required');
  return repo.createEmployee({ ...data, organization_id: requireOrg(user) });
}

export async function updateEmployee(id, user, data) {
  const emp = await repo.updateEmployee(id, requireOrg(user), data);
  if (!emp) throw new NotFoundError('Employee not found');
  return emp;
}

export async function listDepartments(user) {
  return repo.listDepartments(requireOrg(user));
}

export async function createDepartment(user, data) {
  if (!data.name) throw new ValidationError('Department name is required');
  return repo.createDepartment({ ...data, organization_id: requireOrg(user) });
}

export async function createLeaveRequest(user, data) {
  if (!data.employee_id || !data.start_date || !data.end_date) {
    throw new ValidationError('employee_id, start_date and end_date are required');
  }
  return repo.createLeaveRequest(data);
}

export async function listLeaveRequests(employeeId) {
  return repo.listLeaveRequests(employeeId);
}

export async function recordAttendance(user, data) {
  if (!data.employee_id || !data.work_date) {
    throw new ValidationError('employee_id and work_date are required');
  }
  return repo.recordAttendance(data);
}

export async function listAttendance(filters) {
  return repo.listAttendance(filters);
}

export async function listSubcontractors(user) {
  return repo.listSubcontractors(requireOrg(user));
}

export async function createSubcontractor(user, data) {
  if (!data.company_name) throw new ValidationError('company_name is required');
  return repo.createSubcontractor({ ...data, organization_id: requireOrg(user) });
}
