import * as repo from '../repositories/financeRepository.js';
import { NotFoundError, ValidationError, ForbiddenError } from '../../../utils/AppError.js';

function requireOrg(user) {
  if (!user.organization_id) throw new ForbiddenError('User has no organization');
  return user.organization_id;
}

export async function listInvoices(user, filters) {
  return repo.listInvoices({ organization_id: requireOrg(user), ...filters });
}

export async function getInvoice(id, user) {
  const inv = await repo.getInvoice(id, requireOrg(user));
  if (!inv) throw new NotFoundError('Invoice not found');
  return inv;
}

export async function createInvoice(user, data) {
  if (!data.invoice_number || !data.client_name) {
    throw new ValidationError('invoice_number and client_name are required');
  }
  return repo.createInvoice({
    ...data,
    organization_id: requireOrg(user),
    created_by: user.id,
  });
}

export async function recordPayment(user, data) {
  if (!data.amount || data.amount <= 0) throw new ValidationError('Valid amount is required');
  return repo.recordPayment({
    ...data,
    organization_id: requireOrg(user),
    created_by: user.id,
  });
}

export async function listPayments(user, filters) {
  return repo.listPayments({ organization_id: requireOrg(user), ...filters });
}

export async function createExpense(user, data) {
  if (!data.amount || data.amount <= 0) throw new ValidationError('Valid amount is required');
  return repo.createExpense({
    ...data,
    organization_id: requireOrg(user),
    submitted_by: user.id,
  });
}

export async function listExpenses(user, filters) {
  return repo.listExpenses({ organization_id: requireOrg(user), ...filters });
}

export async function listProjectBudgets(projectId, user) {
  requireOrg(user);
  return repo.listProjectBudgets(projectId);
}

export async function setProjectBudget(projectId, user, { category, budgeted_amount }) {
  requireOrg(user);
  if (!category) throw new ValidationError('category is required');
  return repo.upsertProjectBudget(projectId, category, budgeted_amount || 0);
}

export async function getSummary(user) {
  return repo.getFinanceSummary(requireOrg(user));
}
