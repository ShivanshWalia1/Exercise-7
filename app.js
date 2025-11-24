import express from 'express'
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import userRouter from './routes/user.js'
import loginRouter from './routes/login.js';
import { verifyToken } from './middleware/verifytoken.js'
import { rateLimiter } from './middleware/ratelimiter.js'
const port = 3000
const app = express()

const swaggerDocument = YAML.load('./swagger.yaml');

app.use(express.json())
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/', loginRouter);
app.use('/user', verifyToken,rateLimiter,userRouter);

app.listen(port, ()=>{
    console.log('Listening on port 3000')
    console.log(`Swagger UI running on http://localhost:3000/api-docs`);
})

export default app