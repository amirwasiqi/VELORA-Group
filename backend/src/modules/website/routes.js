import { Router } from 'express';
import * as controller from './controllers/websiteController.js';

const router = Router();

// Public website content
router.get('/home', controller.getHome);
router.get('/settings', controller.getSettings);
router.get('/pages/:slug', controller.getPage);
router.get('/services', controller.getServices);
router.get('/services/:slug', controller.getService);
router.get('/projects', controller.getProjects);
router.get('/projects/:slug', controller.getProject);
router.get('/team', controller.getTeam);
router.get('/articles', controller.getArticles);
router.get('/articles/:slug', controller.getArticle);

// Lead forms
router.post('/leads', controller.submitLead);

export default router;
