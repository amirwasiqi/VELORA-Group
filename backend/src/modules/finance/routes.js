import { Router } from 'express';
import * as controller from './controllers/financeController.js';
import { authenticate, requireRoles } from '../../middleware/auth.js';

const router = Router();
router.use(authenticate(true));

router.get('/summary', controller.summary);
router.get('/invoices', controller.listInvoices);
router.get('/invoices/:id', controller.getInvoice);
router.post('/invoices', requireRoles('super-admin', 'company-admin', 'finance-manager', 'project-manager'), controller.createInvoice);
router.post('/payments', requireRoles('super-admin', 'company-admin', 'finance-manager'), controller.recordPayment);
router.get('/payments', controller.listPayments);
router.post('/expenses', controller.createExpense);
router.get('/expenses', controller.listExpenses);
router.get('/projects/:projectId/budgets', controller.listBudgets);
router.post('/projects/:projectId/budgets', requireRoles('super-admin', 'company-admin', 'finance-manager', 'project-manager'), controller.setBudget);

export default router;
