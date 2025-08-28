import express from 'express'
import {routeError} from '../handlers'

import videoRoutes from './videos.routes'

import transactionRoutes from "./transaction.routes";



const router: express.Router = express.Router();



router.use('/health',(req,res)=>{
    res.send({status:'OK'})
})

router.use('/videos',videoRoutes)

router.use('/transactions',transactionRoutes)

router.use(routeError)

export default router