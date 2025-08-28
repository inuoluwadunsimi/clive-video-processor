import express from 'express';
import {VideoController,TransactionController} from '../controllers'

const router = express.Router();

router.post('/', VideoController.createVideo  );

router.get('/', VideoController.getVideos);

router.get('/:jobId/status', VideoController.getVideoStatusByJobId );

export default router;