import { query } from '../../../config/database.js';

export async function createProject(data) {
  const result = await query(
    `INSERT INTO projects (
      organization_id, code, name, description, status, project_type,
      address_line1, city, state, postal_code, start_date, planned_end_date,
      budget, client_name, project_manager_id, cover_image, created_by
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
    RETURNING *`,
    [
      data.organization_id, data.code, data.name, data.description,
      data.status || 'planning', data.project_type,
      data.address_line1, data.city, data.state, data.postal_code,
      data.start_date, data.planned_end_date, data.budget,
      data.client_name, data.project_manager_id, data.cover_image, data.created_by,
    ]
  );
  return result.rows[0];
}

export async function listProjects({ organization_id, status, page = 1, limit = 20 }) {
  const conditions = ['organization_id = $1'];
  const params = [organization_id];
  let idx = 2;

  if (status) {
    conditions.push(`status = $${idx++}`);
    params.push(status);
  }

  const where = conditions.join(' AND ');
  const offset = (page - 1) * limit;

  const countRes = await query(`SELECT COUNT(*)::int AS total FROM projects WHERE ${where}`, params);
  const dataRes = await query(
    `SELECT p.*, u.first_name AS pm_first_name, u.last_name AS pm_last_name
     FROM projects p
     LEFT JOIN users u ON u.id = p.project_manager_id
     WHERE ${where}
     ORDER BY p.created_at DESC
     LIMIT $${idx} OFFSET $${idx + 1}`,
    [...params, limit, offset]
  );

  return {
    data: dataRes.rows,
    pagination: {
      page,
      limit,
      total: countRes.rows[0].total,
      totalPages: Math.ceil(countRes.rows[0].total / limit),
    },
  };
}

export async function getProjectById(id, organization_id) {
  const result = await query(
    `SELECT p.*, u.first_name AS pm_first_name, u.last_name AS pm_last_name
     FROM projects p
     LEFT JOIN users u ON u.id = p.project_manager_id
     WHERE p.id = $1 AND p.organization_id = $2`,
    [id, organization_id]
  );
  return result.rows[0] || null;
}

export async function updateProject(id, organization_id, data) {
  const fields = [];
  const params = [];
  let idx = 1;

  const allowed = [
    'name', 'description', 'status', 'project_type', 'address_line1', 'city',
    'state', 'postal_code', 'start_date', 'planned_end_date', 'actual_end_date',
    'budget', 'actual_cost', 'client_name', 'project_manager_id', 'cover_image',
  ];

  for (const key of allowed) {
    if (data[key] !== undefined) {
      fields.push(`${key} = $${idx++}`);
      params.push(data[key]);
    }
  }

  if (fields.length === 0) return getProjectById(id, organization_id);

  params.push(id, organization_id);
  const result = await query(
    `UPDATE projects SET ${fields.join(', ')} WHERE id = $${idx} AND organization_id = $${idx + 1} RETURNING *`,
    params
  );
  return result.rows[0] || null;
}

export async function createSite(data) {
  const result = await query(
    `INSERT INTO construction_sites (project_id, name, code, address_line1, city, state, latitude, longitude)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
    [data.project_id, data.name, data.code, data.address_line1, data.city, data.state, data.latitude, data.longitude]
  );
  return result.rows[0];
}

export async function listSites(projectId) {
  const result = await query(
    `SELECT * FROM construction_sites WHERE project_id = $1 ORDER BY name`,
    [projectId]
  );
  return result.rows;
}

export async function createTask(data) {
  const result = await query(
    `INSERT INTO tasks (
      project_id, site_id, phase_id, parent_task_id, title, description,
      status, priority, assigned_to, start_date, due_date, estimated_hours, created_by
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING *`,
    [
      data.project_id, data.site_id, data.phase_id, data.parent_task_id,
      data.title, data.description, data.status || 'todo', data.priority || 'medium',
      data.assigned_to, data.start_date, data.due_date, data.estimated_hours, data.created_by,
    ]
  );
  return result.rows[0];
}

export async function listTasks(projectId, { status, assigned_to } = {}) {
  const conditions = ['project_id = $1'];
  const params = [projectId];
  let idx = 2;

  if (status) {
    conditions.push(`status = $${idx++}`);
    params.push(status);
  }
  if (assigned_to) {
    conditions.push(`assigned_to = $${idx++}`);
    params.push(assigned_to);
  }

  const result = await query(
    `SELECT t.*, u.first_name AS assignee_first_name, u.last_name AS assignee_last_name
     FROM tasks t
     LEFT JOIN users u ON u.id = t.assigned_to
     WHERE ${conditions.join(' AND ')}
     ORDER BY t.sort_order, t.due_date NULLS LAST, t.created_at`,
    params
  );
  return result.rows;
}

export async function updateTask(id, projectId, data) {
  const fields = [];
  const params = [];
  let idx = 1;
  const allowed = ['title', 'description', 'status', 'priority', 'assigned_to', 'start_date', 'due_date', 'estimated_hours', 'actual_hours'];

  for (const key of allowed) {
    if (data[key] !== undefined) {
      fields.push(`${key} = $${idx++}`);
      params.push(data[key]);
    }
  }

  if (data.status === 'done') {
    fields.push(`completed_at = NOW()`);
  }

  if (fields.length === 0) return null;

  params.push(id, projectId);
  const result = await query(
    `UPDATE tasks SET ${fields.join(', ')} WHERE id = $${idx} AND project_id = $${idx + 1} RETURNING *`,
    params
  );
  return result.rows[0] || null;
}

export async function createMilestone(data) {
  const result = await query(
    `INSERT INTO milestones (project_id, name, description, due_date, status)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [data.project_id, data.name, data.description, data.due_date, data.status || 'pending']
  );
  return result.rows[0];
}

export async function listMilestones(projectId) {
  const result = await query(
    `SELECT * FROM milestones WHERE project_id = $1 ORDER BY due_date NULLS LAST`,
    [projectId]
  );
  return result.rows;
}

export async function addProjectMember(projectId, userId, roleLabel) {
  const result = await query(
    `INSERT INTO project_members (project_id, user_id, role_label)
     VALUES ($1, $2, $3)
     ON CONFLICT (project_id, user_id) DO UPDATE SET role_label = EXCLUDED.role_label, is_active = TRUE
     RETURNING *`,
    [projectId, userId, roleLabel]
  );
  return result.rows[0];
}

export async function listProjectMembers(projectId) {
  const result = await query(
    `SELECT pm.*, u.email, u.first_name, u.last_name
     FROM project_members pm
     JOIN users u ON u.id = pm.user_id
     WHERE pm.project_id = $1 AND pm.is_active = TRUE`,
    [projectId]
  );
  return result.rows;
}
