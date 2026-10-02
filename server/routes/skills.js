import { Router } from 'express';
import Skill from '../models/Skill.js';
import auth from '../middleware/auth.js';
import {
  createResource,
  deleteResource,
  getResource,
  listResources,
  skillFields,
  updateResource
} from '../controllers/resourceController.js';

const router = Router();

router.get('/', listResources(Skill));
router.post('/', auth, createResource(Skill, skillFields, ['name']));
router.get('/:id', getResource(Skill));
router.put('/:id', auth, updateResource(Skill, skillFields));
router.delete('/:id', auth, deleteResource(Skill));

export default router;
