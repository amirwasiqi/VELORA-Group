import * as hrService from '../services/hrService.js';
import { success, created } from '../../../utils/apiResponse.js';

export async function listEmployees(req, res, next) {
  try {
    const result = await hrService.listEmployees(req.user, {
      status: req.query.status,
      department_id: req.query.department_id,
      page: req.query.page ? parseInt(req.query.page, 10) : 1,
    });
    return success(res, result);
  } catch (err) { next(err); }
}

export async function getEmployee(req, res, next) {
  try {
    const emp = await hrService.getEmployee(req.params.id, req.user);
    return success(res, emp);
  } catch (err) { next(err); }
}

export async function createEmployee(req, res, next) {
  try {
    const emp = await hrService.createEmployee(req.user, req.body);
    return created(res, emp, 'Employee created');
  } catch (err) { next(err); }
}

export async function updateEmployee(req, res, next) {
  try {
    const emp = await hrService.updateEmployee(req.params.id, req.user, req.body);
    return success(res, emp, 'Employee updated');
  } catch (err) { next(err); }
}

export async function listDepartments(req, res, next) {
  try {
    const deps = await hrService.listDepartments(req.user);
    return success(res, deps);
  } catch (err) { next(err); }
}

export async function createDepartment(req, res, next) {
  try {
    const dep = await hrService.createDepartment(req.user, req.body);
    return created(res, dep, 'Department created');
  } catch (err) { next(err); }
}

export async function createLeave(req, res, next) {
  try {
    const leave = await hrService.createLeaveRequest(req.user, req.body);
    return created(res, leave, 'Leave request submitted');
  } catch (err) { next(err); }
}

export async function listLeave(req, res, next) {
  try {
    const leaves = await hrService.listLeaveRequests(req.params.employeeId);
    return success(res, leaves);
  } catch (err) { next(err); }
}

export async function recordAttendance(req, res, next) {
  try {
    const rec = await hrService.recordAttendance(req.user, req.body);
    return created(res, rec, 'Attendance recorded');
  } catch (err) { next(err); }
}

export async function listAttendance(req, res, next) {
  try {
    const records = await hrService.listAttendance({
      employee_id: req.query.employee_id,
      project_id: req.query.project_id,
      from: req.query.from,
      to: req.query.to,
    });
    return success(res, records);
  } catch (err) { next(err); }
}

export async function listSubcontractors(req, res, next) {
  try {
    const list = await hrService.listSubcontractors(req.user);
    return success(res, list);
  } catch (err) { next(err); }
}

export async function createSubcontractor(req, res, next) {
  try {
    const sub = await hrService.createSubcontractor(req.user, req.body);
    return created(res, sub, 'Subcontractor created');
  } catch (err) { next(err); }
}
