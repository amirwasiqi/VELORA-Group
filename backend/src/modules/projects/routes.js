import { Router } from 'express';
import * as controller from './controllers/projectController.js';
import { authenticate, requireRoles } from '../../middleware/auth.js';

const router = Router();

// All project routes require authentication
router.use(authenticate(true));

router.post('/', requireRoles('super-admin', 'company-admin', 'operations-manager', 'project-manager'), controller.create);
router.get('/', controller.list);
router.get('/:id', controller.get);
router.patch('/:id', requireRoles('super-admin', 'company-admin', 'operations-manager', 'project-manager'), controller.update);

router.post('/:id/sites', requireRoles('super-admin', 'company-admin', 'operations-manager', 'project-manager', 'construction-manager'), controller.createSite);
router.get('/:id/sites', controller.listSites);

router.post('/:id/tasks', controller.createTask);
router.get('/:id/tasks', controller.listTasks);
router.patch('/:id/tasks/:taskId', controller.updateTask);

router.post('/:id/milestones', requireRoles('super-admin', 'company-admin', 'operations-manager', 'project-manager'), controller.createMilestone);
router.get('/:id/milestones', controller.listMilestones);

router.post('/:id/members', requireRoles('super-admin', 'company-admin', 'operations-manager', 'project-manager'), controller.addMember);
router.get('/:id/members', controller.listMembers);

export default router;
