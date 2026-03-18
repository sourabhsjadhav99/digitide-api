import { Router } from 'express';
import { createPolicy, deletePolicy, getPolicy, listPolicies, updatePolicy } from '../controllers/policies.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

export const policiesRouter = Router();


policiesRouter.get('/', listPolicies);
policiesRouter.get('/:id', getPolicy);
policiesRouter.post('/', requireAuth, createPolicy);
policiesRouter.put('/:id', requireAuth, updatePolicy);
policiesRouter.delete('/:id', requireAuth, deletePolicy);