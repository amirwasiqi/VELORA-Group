import { Router } from 'express';
import * as controller from './controllers/hrController.js';
import { authenticate, requireRoles } from '../../middleware/auth.js';

const router = Router();
router.use(authenticate(true));

router.get('/employees', controller.listEmployees);
router.get('/employees/:id', controller.getEmployee);
router.post('/employees', requireRoles('super-admin', 'company-admin', 'hr-manager'), controller.createEmployee);
router.patch('/employees/:id', requireRoles('super-admin', 'company-admin', 'hr-manager'), controller.updateEmployee);

router.get('/departments', controller.listDepartments);
router.post('/departments', requireRoles('super-admin', 'company-admin', 'hr-manager'), controller.createDepartment);

router.post('/leave', controller.createLeave);
router.get('/leave/:employeeId', controller.listLeave);

router.post('/attendance', controller.recordAttendance);
router.get('/attendance', controller.listAttendance);

router.get('/subcontractors', controller.listSubcontractors);
router.post('/subcontractors', requireRoles('super-admin', 'company-admin', 'hr-manager', 'operations-manager'), controller.createSubcontractor);

export default router;
