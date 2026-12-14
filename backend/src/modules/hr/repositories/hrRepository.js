import { query } from '../../../config/database.js';

export async function listEmployees({ organization_id, status, department_id, page = 1, limit = 20 }) {
  const conditions = ['organization_id = $1'];
  const params = [organization_id];
  let idx = 2;
  if (status) { conditions.push(`status = $${idx++}`); params.push(status); }
  if (department_id) { conditions.push(`department_id = $${idx++}`); params.push(department_id); }
  const offset = (page - 1) * limit;
  const countRes = await query(`SELECT COUNT(*)::int AS total FROM employees WHERE ${conditions.join(' AND ')}`, params);
  const dataRes = await query(
    `SELECT e.*, d.name AS department_name
     FROM employees e LEFT JOIN departments d ON d.id = e.department_id
     WHERE ${conditions.join(' AND ')}
     ORDER BY e.last_name, e.first_name
     LIMIT $${idx} OFFSET $${idx+1}`,
    [...params, limit, offset]
  );
  return { data: dataRes.rows, pagination: { page, limit, total: countRes.rows[0].total, totalPages: Math.ceil(countRes.rows[0].total / limit) } };
}

export async function getEmployee(id, organization_id) {
  const result = await query(
    `SELECT e.*, d.name AS department_name FROM employees e
     LEFT JOIN departments d ON d.id = e.department_id
     WHERE e.id = $1 AND e.organization_id = $2`,
    [id, organization_id]
  );
  return result.rows[0] || null;
}

export async function createEmployee(data) {
  const result = await query(
    `INSERT INTO employees (
      organization_id, user_id, employee_number, first_name, last_name, email, phone,
      department_id, position_title, employment_type, hire_date, status, pay_rate, pay_type, skills
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING *`,
    [
      data.organization_id, data.user_id, data.employee_number, data.first_name, data.last_name,
      data.email, data.phone, data.department_id, data.position_title, data.employment_type || 'full_time',
      data.hire_date, data.status || 'active', data.pay_rate, data.pay_type || 'hourly', data.skills || [],
    ]
  );
  return result.rows[0];
}

export async function updateEmployee(id, organization_id, data) {
  const fields = [];
  const params = [];
  let idx = 1;
  const allowed = ['first_name','last_name','email','phone','department_id','position_title','employment_type','status','pay_rate','pay_type','skills','termination_date'];
  for (const key of allowed) {
    if (data[key] !== undefined) {
      fields.push(`${key} = $${idx++}`);
      params.push(data[key]);
    }
  }
  if (!fields.length) return getEmployee(id, organization_id);
  params.push(id, organization_id);
  const result = await query(
    `UPDATE employees SET ${fields.join(', ')} WHERE id = $${idx} AND organization_id = $${idx+1} RETURNING *`,
    params
  );
  return result.rows[0] || null;
}

export async function listDepartments(organization_id) {
  const result = await query(
    `SELECT d.*, u.first_name AS manager_first_name, u.last_name AS manager_last_name
     FROM departments d LEFT JOIN users u ON u.id = d.manager_id
     WHERE d.organization_id = $1 AND d.is_active = TRUE ORDER BY d.name`,
    [organization_id]
  );
  return result.rows;
}

export async function createDepartment(data) {
  const result = await query(
    `INSERT INTO departments (organization_id, name, code, manager_id) VALUES ($1,$2,$3,$4) RETURNING *`,
    [data.organization_id, data.name, data.code, data.manager_id]
  );
  return result.rows[0];
}

export async function createLeaveRequest(data) {
  const result = await query(
    `INSERT INTO leave_requests (employee_id, leave_type, start_date, end_date, days, reason, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [data.employee_id, data.leave_type, data.start_date, data.end_date, data.days, data.reason, data.status || 'pending']
  );
  return result.rows[0];
}

export async function listLeaveRequests(employee_id) {
  const result = await query(
    `SELECT * FROM leave_requests WHERE employee_id = $1 ORDER BY start_date DESC`,
    [employee_id]
  );
  return result.rows;
}

export async function recordAttendance(data) {
  const result = await query(
    `INSERT INTO attendance_records (
      employee_id, project_id, site_id, work_date, clock_in, clock_out, break_minutes, total_hours, overtime_hours, source, notes
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
    ON CONFLICT (employee_id, work_date, project_id) DO UPDATE SET
      clock_in = EXCLUDED.clock_in, clock_out = EXCLUDED.clock_out,
      break_minutes = EXCLUDED.break_minutes, total_hours = EXCLUDED.total_hours,
      overtime_hours = EXCLUDED.overtime_hours, notes = EXCLUDED.notes
    RETURNING *`,
    [
      data.employee_id, data.project_id, data.site_id, data.work_date,
      data.clock_in, data.clock_out, data.break_minutes || 0,
      data.total_hours, data.overtime_hours || 0, data.source || 'manual', data.notes,
    ]
  );
  return result.rows[0];
}

export async function listAttendance({ employee_id, project_id, from, to }) {
  const conditions = ['employee_id = $1'];
  const params = [employee_id];
  let idx = 2;
  if (project_id) { conditions.push(`project_id = $${idx++}`); params.push(project_id); }
  if (from) { conditions.push(`work_date >= $${idx++}`); params.push(from); }
  if (to) { conditions.push(`work_date <= $${idx++}`); params.push(to); }
  const result = await query(
    `SELECT * FROM attendance_records WHERE ${conditions.join(' AND ')} ORDER BY work_date DESC`,
    params
  );
  return result.rows;
}

export async function listSubcontractors(organization_id) {
  const result = await query(
    `SELECT * FROM subcontractors WHERE organization_id = $1 ORDER BY company_name`,
    [organization_id]
  );
  return result.rows;
}

export async function createSubcontractor(data) {
  const result = await query(
    `INSERT INTO subcontractors (organization_id, company_name, contact_name, email, phone, status, trades, license_number)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
    [
      data.organization_id, data.company_name, data.contact_name, data.email, data.phone,
      data.status || 'pending', data.trades || [], data.license_number,
    ]
  );
  return result.rows[0];
}
