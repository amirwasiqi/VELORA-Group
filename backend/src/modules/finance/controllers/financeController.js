import * as financeService from '../services/financeService.js';
import { success, created } from '../../../utils/apiResponse.js';

export async function listInvoices(req, res, next) {
  try {
    const result = await financeService.listInvoices(req.user, {
      status: req.query.status,
      project_id: req.query.project_id,
      page: req.query.page ? parseInt(req.query.page, 10) : 1,
      limit: req.query.limit ? parseInt(req.query.limit, 10) : 20,
    });
    return success(res, result);
  } catch (err) { next(err); }
}

export async function getInvoice(req, res, next) {
  try {
    const inv = await financeService.getInvoice(req.params.id, req.user);
    return success(res, inv);
  } catch (err) { next(err); }
}

export async function createInvoice(req, res, next) {
  try {
    const inv = await financeService.createInvoice(req.user, req.body);
    return created(res, inv, 'Invoice created');
  } catch (err) { next(err); }
}

export async function recordPayment(req, res, next) {
  try {
    const payment = await financeService.recordPayment(req.user, req.body);
    return created(res, payment, 'Payment recorded');
  } catch (err) { next(err); }
}

export async function listPayments(req, res, next) {
  try {
    const payments = await financeService.listPayments(req.user, {
      invoice_id: req.query.invoice_id,
      page: req.query.page ? parseInt(req.query.page, 10) : 1,
    });
    return success(res, payments);
  } catch (err) { next(err); }
}

export async function createExpense(req, res, next) {
  try {
    const exp = await financeService.createExpense(req.user, req.body);
    return created(res, exp, 'Expense submitted');
  } catch (err) { next(err); }
}

export async function listExpenses(req, res, next) {
  try {
    const expenses = await financeService.listExpenses(req.user, {
      project_id: req.query.project_id,
      status: req.query.status,
    });
    return success(res, expenses);
  } catch (err) { next(err); }
}

export async function listBudgets(req, res, next) {
  try {
    const budgets = await financeService.listProjectBudgets(req.params.projectId, req.user);
    return success(res, budgets);
  } catch (err) { next(err); }
}

export async function setBudget(req, res, next) {
  try {
    const budget = await financeService.setProjectBudget(req.params.projectId, req.user, req.body);
    return success(res, budget, 'Budget updated');
  } catch (err) { next(err); }
}

export async function summary(req, res, next) {
  try {
    const data = await financeService.getSummary(req.user);
    return success(res, data);
  } catch (err) { next(err); }
}
