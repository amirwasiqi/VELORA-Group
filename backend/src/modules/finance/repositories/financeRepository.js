import { query } from '../../../config/database.js';

export async function listInvoices({ organization_id, status, project_id, page = 1, limit = 20 }) {
  const conditions = ['organization_id = $1'];
  const params = [organization_id];
  let idx = 2;
  if (status) { conditions.push(`status = $${idx++}`); params.push(status); }
  if (project_id) { conditions.push(`project_id = $${idx++}`); params.push(project_id); }
  const where = conditions.join(' AND ');
  const offset = (page - 1) * limit;
  const countRes = await query(`SELECT COUNT(*)::int AS total FROM invoices WHERE ${where}`, params);
  const dataRes = await query(
    `SELECT * FROM invoices WHERE ${where} ORDER BY issue_date DESC, created_at DESC LIMIT $${idx} OFFSET $${idx+1}`,
    [...params, limit, offset]
  );
  return { data: dataRes.rows, pagination: { page, limit, total: countRes.rows[0].total, totalPages: Math.ceil(countRes.rows[0].total / limit) } };
}

export async function getInvoice(id, organization_id) {
  const inv = await query(`SELECT * FROM invoices WHERE id = $1 AND organization_id = $2`, [id, organization_id]);
  if (!inv.rows[0]) return null;
  const lines = await query(`SELECT * FROM invoice_lines WHERE invoice_id = $1 ORDER BY sort_order`, [id]);
  return { ...inv.rows[0], lines: lines.rows };
}

export async function createInvoice(data) {
  const result = await query(
    `INSERT INTO invoices (
      organization_id, project_id, invoice_number, client_name, client_email,
      status, issue_date, due_date, subtotal, tax_amount, total, currency, notes, billing_method, created_by
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING *`,
    [
      data.organization_id, data.project_id, data.invoice_number, data.client_name, data.client_email,
      data.status || 'draft', data.issue_date || new Date(), data.due_date,
      data.subtotal || 0, data.tax_amount || 0, data.total || 0, data.currency || 'USD',
      data.notes, data.billing_method || 'fixed_price', data.created_by,
    ]
  );
  const invoice = result.rows[0];
  if (data.lines?.length) {
    for (let i = 0; i < data.lines.length; i++) {
      const line = data.lines[i];
      const amount = (line.quantity || 1) * (line.unit_price || 0);
      await query(
        `INSERT INTO invoice_lines (invoice_id, description, quantity, unit_price, amount, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [invoice.id, line.description, line.quantity || 1, line.unit_price || 0, amount, i]
      );
    }
  }
  return getInvoice(invoice.id, data.organization_id);
}

export async function recordPayment(data) {
  const result = await query(
    `INSERT INTO payments (organization_id, invoice_id, project_id, amount, currency, payment_method, payment_date, reference, status, notes, created_by)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
    [
      data.organization_id, data.invoice_id, data.project_id, data.amount, data.currency || 'USD',
      data.payment_method || 'manual', data.payment_date || new Date(), data.reference,
      data.status || 'completed', data.notes, data.created_by,
    ]
  );
  if (data.invoice_id) {
    await query(
      `UPDATE invoices SET amount_paid = amount_paid + $1,
       status = CASE WHEN amount_paid + $1 >= total THEN 'paid' WHEN amount_paid + $1 > 0 THEN 'partial' ELSE status END
       WHERE id = $2`,
      [data.amount, data.invoice_id]
    );
  }
  return result.rows[0];
}

export async function listPayments({ organization_id, invoice_id, page = 1, limit = 20 }) {
  const conditions = ['organization_id = $1'];
  const params = [organization_id];
  let idx = 2;
  if (invoice_id) { conditions.push(`invoice_id = $${idx++}`); params.push(invoice_id); }
  const offset = (page - 1) * limit;
  const dataRes = await query(
    `SELECT * FROM payments WHERE ${conditions.join(' AND ')} ORDER BY payment_date DESC LIMIT $${idx} OFFSET $${idx+1}`,
    [...params, limit, offset]
  );
  return dataRes.rows;
}

export async function createExpense(data) {
  const result = await query(
    `INSERT INTO expenses (organization_id, project_id, category, description, amount, currency, expense_date, status, submitted_by)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
    [
      data.organization_id, data.project_id, data.category, data.description, data.amount,
      data.currency || 'USD', data.expense_date || new Date(), data.status || 'pending', data.submitted_by,
    ]
  );
  return result.rows[0];
}

export async function listExpenses({ organization_id, project_id, status, page = 1, limit = 20 }) {
  const conditions = ['organization_id = $1'];
  const params = [organization_id];
  let idx = 2;
  if (project_id) { conditions.push(`project_id = $${idx++}`); params.push(project_id); }
  if (status) { conditions.push(`status = $${idx++}`); params.push(status); }
  const offset = (page - 1) * limit;
  const dataRes = await query(
    `SELECT * FROM expenses WHERE ${conditions.join(' AND ')} ORDER BY expense_date DESC LIMIT $${idx} OFFSET $${idx+1}`,
    [...params, limit, offset]
  );
  return dataRes.rows;
}

export async function upsertProjectBudget(projectId, category, budgeted_amount) {
  const result = await query(
    `INSERT INTO project_budgets (project_id, category, budgeted_amount)
     VALUES ($1, $2, $3)
     ON CONFLICT (project_id, category) DO UPDATE SET budgeted_amount = EXCLUDED.budgeted_amount
     RETURNING *`,
    [projectId, category, budgeted_amount]
  );
  return result.rows[0];
}

export async function listProjectBudgets(projectId) {
  const result = await query(`SELECT * FROM project_budgets WHERE project_id = $1 ORDER BY category`, [projectId]);
  return result.rows;
}

export async function getFinanceSummary(organization_id) {
  const inv = await query(
    `SELECT
       COUNT(*) FILTER (WHERE status IN ('sent','partial','overdue')) AS open_invoices,
       COALESCE(SUM(total - amount_paid) FILTER (WHERE status IN ('sent','partial','overdue')), 0) AS outstanding,
       COALESCE(SUM(total) FILTER (WHERE status = 'paid'), 0) AS collected
     FROM invoices WHERE organization_id = $1`,
    [organization_id]
  );
  const exp = await query(
    `SELECT COALESCE(SUM(amount) FILTER (WHERE status = 'approved'), 0) AS approved_expenses
     FROM expenses WHERE organization_id = $1`,
    [organization_id]
  );
  return { ...inv.rows[0], ...exp.rows[0] };
}
