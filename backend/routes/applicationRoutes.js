import { Router } from 'express';
import * as controller from '../controllers/applicationController.js';
import validateObjectId from '../middleware/validateObjectId.js';

const router = Router();

router.route('/')
  .get(controller.getApplications)
  .post(controller.createApplication);

router.get('/stats', controller.getStats); // must stay above /:id

router.route('/:id')
  .all(validateObjectId)
  .get(controller.getApplication)
  .put(controller.updateApplication)
  .delete(controller.deleteApplication);

export default router;
