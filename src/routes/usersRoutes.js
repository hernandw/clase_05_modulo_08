import express from 'express'
import authController from '../controllers/usersController.js'
const router = express.Router()

router.get('/', authController.home)


export default router