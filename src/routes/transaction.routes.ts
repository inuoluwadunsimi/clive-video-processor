import express from 'express';
import {TransactionController} from "../controllers";

const router = express.Router();

router.post('/', TransactionController.createTransaction );
router.get('/', TransactionController.getTansactions );
router.get('/:transactionId/status', TransactionController.getTransactionStatusById);

export default router;