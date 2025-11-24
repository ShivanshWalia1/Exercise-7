import express from 'express';
import jwt from 'jsonwebtoken';
import { getAuthUser } from '../databases/authdb.js';
import { rateLimiter } from '../middleware/ratelimiter.js';

const router = express.Router();


router.post('/login', rateLimiter, (req, res) => {    
    const { username, password } = req.body;
    const authUser = getAuthUser(username);

    if (!authUser || authUser.password !== password)
        return res.status(401).json({ error: "Login failed" });

    const token = jwt.sign({ username }, 'my_secret_key', {
        expiresIn: '1h'
    });

    res.json({
        username,
        access_token: token,
        token_type: "Bearer",
        expires_in: "1h"
    });
});

export default router;