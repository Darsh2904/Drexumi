import express      from 'express'
import rateLimit    from 'express-rate-limit'
import { submitContact } from '../controllers/contactController.js'

const router  = express.Router()

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 min
  max: 5,
  message: { success: false, message: 'Too many requests. Try again later.' }
})

router.post('/', limiter, submitContact)

export default router
