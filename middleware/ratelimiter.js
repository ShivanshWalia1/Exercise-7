import settings from './settings.js'
import { getAuthUser } from '../databases/authdb.js'

const limiterSettings = {
    limit: 5,
    windowSizeInMillis: 60 * 1000
};

const getLimiterWindow = () => Math.floor(Date.now() / limiterSettings.windowSizeInMillis);

export const rateLimiter = (req, res, next) => {
    const username = req.user || req.body.username;
    const user = getAuthUser(username);

    if (!user) {
        return res.status(401).json({ error: "Unknown user" });
    }

    if (!user.rateLimiting) {
        user.rateLimiting = {
            window: getLimiterWindow(),
            requestCounter: 0
        }
    }

    const currentWindow = getLimiterWindow();
    if (user.rateLimiting.window < currentWindow) {
        user.rateLimiting.window = currentWindow;
        user.rateLimiting.requestCounter = 1;
    } else {
        user.rateLimiting.requestCounter++;
    }

    const remaining = limiterSettings.limit - user.rateLimiting.requestCounter;

    res.set('X-RateLimit-Limit', limiterSettings.limit)
    res.set('X-RateLimit-Remaining', Math.max(remaining, 0))

    if (user.rateLimiting.requestCounter > limiterSettings.limit)
        return res.status(429).json({ error: "Rate limit exceeded. Try later." })

    next();
};
