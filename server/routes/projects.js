import { Router } from 'express';
import Project from '../models/Project.js';
import auth from '../middleware/auth.js';
import {
  createResource,
  deleteResource,
  getResource,
  listFeaturedProjects,
  listResources,
  projectFields,
  updateResource
} from '../controllers/resourceController.js';

const router = Router();

router.get('/featured', listFeaturedProjects(Project));
router.get('/', listResources(Project));
router.post('/', auth, createResource(Project, projectFields, ['title', 'description']));
router.get('/:id', getResource(Project));
router.put('/:id', auth, updateResource(Project, projectFields));
router.delete('/:id', auth, deleteResource(Project));

export default router;
