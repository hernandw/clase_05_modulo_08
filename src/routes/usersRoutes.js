import express from 'express'
import authController from '../controllers/usersController.js'
const router = express.Router()

router.get('/', authController.home) //carga la pagina principal

router.post('/register', authController.register) //procesa el registro

router.post('/login', authController.login)




export default router